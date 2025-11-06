#!/usr/bin/env python3
"""
Backend API Testing for Cleaning Hustle Coach Application
Tests authentication system and other backend endpoints
"""

import requests
import json
import sys
from datetime import datetime, timedelta
import time

# Configuration
BASE_URL = "https://hustlecoachapp.preview.emergentagent.com/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_test_header(test_name):
    print(f"\n{Colors.BLUE}{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.BLUE}{Colors.BOLD}Testing: {test_name}{Colors.ENDC}")
    print(f"{Colors.BLUE}{Colors.BOLD}{'='*60}{Colors.ENDC}")

def print_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.ENDC}")

def print_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.ENDC}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.ENDC}")

def print_info(message):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.ENDC}")

class AuthenticationTester:
    def __init__(self):
        self.access_token = None
        self.user_data = None
        # Use timestamp to ensure unique email for each test run
        timestamp = int(time.time())
        self.test_user = {
            "name": "Sarah Johnson",
            "email": f"sarah.johnson.{timestamp}@cleaningpro.com",
            "password": "SecurePass123!",
            "business_name": "Johnson's Cleaning Services"
        }
        
    def test_user_signup(self):
        """Test user signup endpoint"""
        print_test_header("User Signup API")
        
        url = f"{BASE_URL}/auth/signup"
        
        try:
            print_info(f"POST {url}")
            print_info(f"Payload: {json.dumps(self.test_user, indent=2)}")
            
            response = requests.post(url, json=self.test_user, timeout=30)
            
            print_info(f"Status Code: {response.status_code}")
            print_info(f"Response Headers: {dict(response.headers)}")
            
            if response.status_code == 200:
                data = response.json()
                print_info(f"Response: {json.dumps(data, indent=2, default=str)}")
                
                # Validate response structure
                required_fields = ["access_token", "token_type", "user"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    print_error(f"Missing required fields: {missing_fields}")
                    return False
                
                # Validate user object
                user = data["user"]
                user_required_fields = ["id", "name", "email", "business_name", "subscription", "trial_ends_at"]
                missing_user_fields = [field for field in user_required_fields if field not in user]
                
                if missing_user_fields:
                    print_error(f"Missing user fields: {missing_user_fields}")
                    return False
                
                # Store token and user data for subsequent tests
                self.access_token = data["access_token"]
                self.user_data = user
                
                # Validate trial period (should be ~14 days from now)
                if user["trial_ends_at"]:
                    trial_end = datetime.fromisoformat(user["trial_ends_at"].replace('Z', '+00:00'))
                    days_until_trial_end = (trial_end - datetime.now(trial_end.tzinfo)).days
                    
                    if 13 <= days_until_trial_end <= 14:
                        print_success(f"Trial period correctly set: {days_until_trial_end} days remaining")
                    else:
                        print_warning(f"Trial period seems incorrect: {days_until_trial_end} days remaining")
                
                # Validate subscription type
                if user["subscription"] == "free_trial":
                    print_success("Subscription correctly set to free_trial")
                else:
                    print_error(f"Expected subscription 'free_trial', got '{user['subscription']}'")
                
                # Validate JWT token format (basic check)
                if len(self.access_token.split('.')) == 3:
                    print_success("JWT token format appears valid")
                else:
                    print_error("JWT token format appears invalid")
                
                print_success("User signup test PASSED")
                return True
                
            elif response.status_code == 400:
                error_data = response.json()
                print_error(f"Signup failed with 400: {error_data}")
                if "Email already registered" in str(error_data):
                    print_warning("User might already exist - this could be expected")
                return False
            else:
                print_error(f"Unexpected status code: {response.status_code}")
                print_error(f"Response: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            print_error(f"Request failed: {str(e)}")
            return False
        except Exception as e:
            print_error(f"Unexpected error: {str(e)}")
            return False
    
    def test_duplicate_signup(self):
        """Test duplicate signup (should fail)"""
        print_test_header("Duplicate Signup Test")
        
        url = f"{BASE_URL}/auth/signup"
        
        try:
            print_info(f"POST {url} (duplicate email)")
            response = requests.post(url, json=self.test_user, timeout=30)
            
            print_info(f"Status Code: {response.status_code}")
            
            if response.status_code == 400:
                data = response.json()
                print_info(f"Response: {json.dumps(data, indent=2)}")
                
                if "Email already registered" in str(data.get("detail", "")):
                    print_success("Duplicate signup correctly rejected")
                    return True
                else:
                    print_error("Expected 'Email already registered' error message")
                    return False
            else:
                print_error(f"Expected 400 status code, got {response.status_code}")
                return False
                
        except Exception as e:
            print_error(f"Test failed: {str(e)}")
            return False
    
    def test_user_signin(self):
        """Test user signin endpoint"""
        print_test_header("User Signin API")
        
        url = f"{BASE_URL}/auth/signin"
        login_data = {
            "email": self.test_user["email"],
            "password": self.test_user["password"]
        }
        
        try:
            print_info(f"POST {url}")
            print_info(f"Payload: {json.dumps(login_data, indent=2)}")
            
            response = requests.post(url, json=login_data, timeout=30)
            
            print_info(f"Status Code: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                print_info(f"Response: {json.dumps(data, indent=2, default=str)}")
                
                # Validate response structure
                required_fields = ["access_token", "token_type", "user"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    print_error(f"Missing required fields: {missing_fields}")
                    return False
                
                # Update token for subsequent tests
                self.access_token = data["access_token"]
                
                print_success("User signin test PASSED")
                return True
            else:
                print_error(f"Signin failed with status {response.status_code}")
                print_error(f"Response: {response.text}")
                return False
                
        except Exception as e:
            print_error(f"Test failed: {str(e)}")
            return False
    
    def test_invalid_signin(self):
        """Test signin with invalid credentials"""
        print_test_header("Invalid Signin Test")
        
        url = f"{BASE_URL}/auth/signin"
        invalid_login = {
            "email": self.test_user["email"],
            "password": "WrongPassword123"
        }
        
        try:
            print_info(f"POST {url} (invalid password)")
            response = requests.post(url, json=invalid_login, timeout=30)
            
            print_info(f"Status Code: {response.status_code}")
            
            if response.status_code == 401:
                print_success("Invalid credentials correctly rejected")
                return True
            else:
                print_error(f"Expected 401 status code, got {response.status_code}")
                return False
                
        except Exception as e:
            print_error(f"Test failed: {str(e)}")
            return False
    
    def test_get_current_user(self):
        """Test get current user endpoint"""
        print_test_header("Get Current User API")
        
        if not self.access_token:
            print_error("No access token available. Run signup/signin first.")
            return False
        
        url = f"{BASE_URL}/auth/me"
        headers = {"Authorization": f"Bearer {self.access_token}"}
        
        try:
            print_info(f"GET {url}")
            print_info(f"Headers: Authorization: Bearer {self.access_token[:20]}...")
            
            response = requests.get(url, headers=headers, timeout=30)
            
            print_info(f"Status Code: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                print_info(f"Response: {json.dumps(data, indent=2, default=str)}")
                
                # Validate user data matches what we expect
                expected_fields = ["id", "name", "email", "business_name", "subscription"]
                missing_fields = [field for field in expected_fields if field not in data]
                
                if missing_fields:
                    print_error(f"Missing user fields: {missing_fields}")
                    return False
                
                if data["email"] == self.test_user["email"]:
                    print_success("Current user data matches expected user")
                else:
                    print_error(f"Email mismatch: expected {self.test_user['email']}, got {data['email']}")
                    return False
                
                print_success("Get current user test PASSED")
                return True
            else:
                print_error(f"Get current user failed with status {response.status_code}")
                print_error(f"Response: {response.text}")
                return False
                
        except Exception as e:
            print_error(f"Test failed: {str(e)}")
            return False
    
    def test_unauthorized_access(self):
        """Test accessing protected endpoint without token"""
        print_test_header("Unauthorized Access Test")
        
        url = f"{BASE_URL}/auth/me"
        
        try:
            print_info(f"GET {url} (no authorization header)")
            response = requests.get(url, timeout=30)
            
            print_info(f"Status Code: {response.status_code}")
            
            if response.status_code == 401:
                print_success("Unauthorized access correctly rejected")
                return True
            else:
                print_error(f"Expected 401 status code, got {response.status_code}")
                return False
                
        except Exception as e:
            print_error(f"Test failed: {str(e)}")
            return False
    
    def test_invalid_token_access(self):
        """Test accessing protected endpoint with invalid token"""
        print_test_header("Invalid Token Access Test")
        
        url = f"{BASE_URL}/auth/me"
        headers = {"Authorization": "Bearer invalid_token_here"}
        
        try:
            print_info(f"GET {url} (invalid token)")
            response = requests.get(url, headers=headers, timeout=30)
            
            print_info(f"Status Code: {response.status_code}")
            
            if response.status_code == 401:
                print_success("Invalid token correctly rejected")
                return True
            else:
                print_error(f"Expected 401 status code, got {response.status_code}")
                return False
                
        except Exception as e:
            print_error(f"Test failed: {str(e)}")
            return False

def main():
    """Run all authentication tests"""
    print(f"{Colors.BOLD}🧪 Cleaning Hustle Coach - Backend Authentication Testing{Colors.ENDC}")
    print(f"{Colors.BOLD}Backend URL: {BASE_URL}{Colors.ENDC}")
    print(f"{Colors.BOLD}Timestamp: {datetime.now().isoformat()}{Colors.ENDC}")
    
    tester = AuthenticationTester()
    
    # Test sequence
    tests = [
        ("User Signup", tester.test_user_signup),
        ("Duplicate Signup", tester.test_duplicate_signup),
        ("User Signin", tester.test_user_signin),
        ("Invalid Signin", tester.test_invalid_signin),
        ("Get Current User", tester.test_get_current_user),
        ("Unauthorized Access", tester.test_unauthorized_access),
        ("Invalid Token Access", tester.test_invalid_token_access),
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print_error(f"Test '{test_name}' crashed: {str(e)}")
            results.append((test_name, False))
    
    # Summary
    print(f"\n{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.BOLD}TEST SUMMARY{Colors.ENDC}")
    print(f"{Colors.BOLD}{'='*60}{Colors.ENDC}")
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "PASS" if result else "FAIL"
        color = Colors.GREEN if result else Colors.RED
        print(f"{color}{status:4} | {test_name}{Colors.ENDC}")
    
    print(f"\n{Colors.BOLD}Results: {passed}/{total} tests passed{Colors.ENDC}")
    
    if passed == total:
        print(f"{Colors.GREEN}{Colors.BOLD}🎉 All authentication tests PASSED!{Colors.ENDC}")
        return True
    else:
        print(f"{Colors.RED}{Colors.BOLD}❌ {total - passed} test(s) FAILED{Colors.ENDC}")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)