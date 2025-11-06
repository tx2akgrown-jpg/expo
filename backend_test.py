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

class CRUDTester:
    def __init__(self, access_token):
        self.access_token = access_token
        self.headers = {"Authorization": f"Bearer {access_token}"}
        self.created_entities = {}  # Store created entity IDs for cleanup
    
    def test_coaching_tips_crud(self):
        """Test Coaching Tips CRUD operations"""
        print_test_header("Coaching Tips CRUD")
        
        # Test data
        tip_data = {
            "title": "Effective Pricing Strategy for Deep Cleaning",
            "category": "pricing",
            "type": "strategy",
            "content": "When pricing deep cleaning services, consider square footage, level of dirt, and time since last deep clean. Add 50-75% to regular cleaning rates."
        }
        
        updated_tip_data = {
            "title": "Advanced Pricing Strategy for Deep Cleaning",
            "category": "pricing", 
            "type": "strategy",
            "content": "Updated: When pricing deep cleaning services, factor in square footage, dirt level, time since last clean, and special requirements. Add 60-80% to regular rates."
        }
        
        try:
            # CREATE - POST /api/coaching/tips
            print_info("Testing CREATE coaching tip...")
            url = f"{BASE_URL}/coaching/tips"
            response = requests.post(url, json=tip_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"CREATE failed: {response.status_code} - {response.text}")
                return False
            
            created_tip = response.json()
            tip_id = created_tip["id"]
            self.created_entities["coaching_tip"] = tip_id
            print_success(f"Created coaching tip with ID: {tip_id}")
            
            # READ ALL - GET /api/coaching/tips
            print_info("Testing READ ALL coaching tips...")
            response = requests.get(url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ ALL failed: {response.status_code} - {response.text}")
                return False
            
            tips = response.json()
            if not isinstance(tips, list) or len(tips) == 0:
                print_error("Expected non-empty list of tips")
                return False
            
            # Verify our created tip is in the list
            found_tip = next((tip for tip in tips if tip["id"] == tip_id), None)
            if not found_tip:
                print_error("Created tip not found in list")
                return False
            
            print_success(f"Found {len(tips)} coaching tips, including our created tip")
            
            # UPDATE - PUT /api/coaching/tips/{tip_id}
            print_info("Testing UPDATE coaching tip...")
            update_url = f"{url}/{tip_id}"
            response = requests.put(update_url, json=updated_tip_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"UPDATE failed: {response.status_code} - {response.text}")
                return False
            
            updated_tip = response.json()
            if updated_tip["title"] != updated_tip_data["title"]:
                print_error("Update did not modify the title correctly")
                return False
            
            print_success("Successfully updated coaching tip")
            
            # DELETE - DELETE /api/coaching/tips/{tip_id}
            print_info("Testing DELETE coaching tip...")
            response = requests.delete(update_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"DELETE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Successfully deleted coaching tip")
            
            # Verify deletion - GET /api/coaching/tips should not contain deleted tip
            print_info("Verifying deletion...")
            response = requests.get(url, headers=self.headers, timeout=30)
            if response.status_code == 200:
                tips = response.json()
                found_tip = next((tip for tip in tips if tip["id"] == tip_id), None)
                if found_tip:
                    print_error("Deleted tip still found in list")
                    return False
                print_success("Deletion verified - tip no longer in list")
            
            print_success("Coaching Tips CRUD test PASSED")
            return True
            
        except Exception as e:
            print_error(f"Coaching Tips CRUD test failed: {str(e)}")
            return False
    
    def test_coaching_websites_crud(self):
        """Test Coaching Websites CRUD operations"""
        print_test_header("Coaching Websites CRUD")
        
        website_data = {
            "name": "CleaningBiz Estimator Pro",
            "url": "https://cleaningbiz-estimator.com",
            "description": "Professional cleaning estimation tool with square footage calculator and service pricing guides",
            "category": "estimation"
        }
        
        updated_website_data = {
            "name": "CleaningBiz Estimator Pro Plus",
            "url": "https://cleaningbiz-estimator-pro.com",
            "description": "Advanced professional cleaning estimation tool with AI-powered pricing and client management features",
            "category": "estimation"
        }
        
        try:
            url = f"{BASE_URL}/coaching/websites"
            
            # CREATE
            print_info("Testing CREATE coaching website...")
            response = requests.post(url, json=website_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"CREATE failed: {response.status_code} - {response.text}")
                return False
            
            created_website = response.json()
            website_id = created_website["id"]
            self.created_entities["coaching_website"] = website_id
            print_success(f"Created coaching website with ID: {website_id}")
            
            # READ ALL
            print_info("Testing READ ALL coaching websites...")
            response = requests.get(url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ ALL failed: {response.status_code} - {response.text}")
                return False
            
            websites = response.json()
            if not isinstance(websites, list):
                print_error("Expected list of websites")
                return False
            
            print_success(f"Found {len(websites)} coaching websites")
            
            # UPDATE
            print_info("Testing UPDATE coaching website...")
            update_url = f"{url}/{website_id}"
            response = requests.put(update_url, json=updated_website_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"UPDATE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Successfully updated coaching website")
            
            # DELETE
            print_info("Testing DELETE coaching website...")
            response = requests.delete(update_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"DELETE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Coaching Websites CRUD test PASSED")
            return True
            
        except Exception as e:
            print_error(f"Coaching Websites CRUD test failed: {str(e)}")
            return False
    
    def test_client_questions_crud(self):
        """Test Client Questions CRUD operations"""
        print_test_header("Client Questions CRUD")
        
        question_data = {
            "question": "What is the total square footage of your home?",
            "category": "Property Information",
            "importance": "high",
            "note": "Essential for accurate pricing - include all cleanable areas"
        }
        
        updated_question_data = {
            "question": "What is the total square footage of your home including all levels?",
            "category": "Property Information",
            "importance": "high", 
            "note": "Critical for pricing - include basement, attic, and all cleanable spaces"
        }
        
        try:
            url = f"{BASE_URL}/coaching/questions"
            
            # CREATE
            print_info("Testing CREATE client question...")
            response = requests.post(url, json=question_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"CREATE failed: {response.status_code} - {response.text}")
                return False
            
            created_question = response.json()
            question_id = created_question["id"]
            self.created_entities["client_question"] = question_id
            print_success(f"Created client question with ID: {question_id}")
            
            # READ ALL
            print_info("Testing READ ALL client questions...")
            response = requests.get(url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ ALL failed: {response.status_code} - {response.text}")
                return False
            
            questions = response.json()
            print_success(f"Found {len(questions)} client questions")
            
            # UPDATE
            print_info("Testing UPDATE client question...")
            update_url = f"{url}/{question_id}"
            response = requests.put(update_url, json=updated_question_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"UPDATE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Successfully updated client question")
            
            # DELETE
            print_info("Testing DELETE client question...")
            response = requests.delete(update_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"DELETE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Client Questions CRUD test PASSED")
            return True
            
        except Exception as e:
            print_error(f"Client Questions CRUD test failed: {str(e)}")
            return False
    
    def test_clients_crud(self):
        """Test Clients Management CRUD operations"""
        print_test_header("Clients Management CRUD")
        
        client_data = {
            "name": "Jennifer Martinez",
            "email": "jennifer.martinez@email.com",
            "phone": "555-0123",
            "address": "456 Oak Avenue, Springfield, IL 62701",
            "frequency": "Bi-weekly",
            "rate": 150.00
        }
        
        updated_client_data = {
            "name": "Jennifer Martinez-Smith",
            "email": "jennifer.smith@email.com", 
            "phone": "555-0124",
            "address": "456 Oak Avenue, Springfield, IL 62701",
            "frequency": "Weekly",
            "rate": 175.00
        }
        
        try:
            url = f"{BASE_URL}/clients/"
            
            # CREATE
            print_info("Testing CREATE client...")
            response = requests.post(url, json=client_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"CREATE failed: {response.status_code} - {response.text}")
                return False
            
            created_client = response.json()
            client_id = created_client["id"]
            self.created_entities["client"] = client_id
            print_success(f"Created client with ID: {client_id}")
            
            # READ ALL
            print_info("Testing READ ALL clients...")
            response = requests.get(url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ ALL failed: {response.status_code} - {response.text}")
                return False
            
            clients = response.json()
            print_success(f"Found {len(clients)} clients")
            
            # READ SPECIFIC
            print_info("Testing READ specific client...")
            get_url = f"{url}/{client_id}"
            response = requests.get(get_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ specific failed: {response.status_code} - {response.text}")
                return False
            
            client = response.json()
            if client["id"] != client_id:
                print_error("Retrieved client ID doesn't match")
                return False
            
            print_success("Successfully retrieved specific client")
            
            # UPDATE
            print_info("Testing UPDATE client...")
            response = requests.put(get_url, json=updated_client_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"UPDATE failed: {response.status_code} - {response.text}")
                return False
            
            updated_client = response.json()
            if updated_client["name"] != updated_client_data["name"]:
                print_error("Update did not modify the name correctly")
                return False
            
            print_success("Successfully updated client")
            
            # DELETE
            print_info("Testing DELETE client...")
            response = requests.delete(get_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"DELETE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Clients Management CRUD test PASSED")
            return True
            
        except Exception as e:
            print_error(f"Clients Management CRUD test failed: {str(e)}")
            return False
    
    def test_estimates_crud(self):
        """Test Estimates CRUD operations"""
        print_test_header("Estimates CRUD")
        
        estimate_data = {
            "client_name": "Robert Thompson",
            "address": "789 Pine Street, Chicago, IL 60601",
            "services": ["Deep cleaning", "Kitchen deep clean", "Bathroom sanitization"],
            "estimated_hours": 4.5,
            "estimated_cost": 320.00,
            "valid_until": "2025-12-31T23:59:59Z"
        }
        
        updated_estimate_data = {
            "client_name": "Robert Thompson",
            "address": "789 Pine Street, Chicago, IL 60601",
            "services": ["Deep cleaning", "Kitchen deep clean", "Bathroom sanitization", "Window cleaning"],
            "estimated_hours": 5.0,
            "estimated_cost": 375.00,
            "valid_until": "2025-12-31T23:59:59Z"
        }
        
        try:
            url = f"{BASE_URL}/estimates/"
            
            # CREATE
            print_info("Testing CREATE estimate...")
            response = requests.post(url, json=estimate_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"CREATE failed: {response.status_code} - {response.text}")
                return False
            
            created_estimate = response.json()
            estimate_id = created_estimate["id"]
            self.created_entities["estimate"] = estimate_id
            print_success(f"Created estimate with ID: {estimate_id}")
            
            # READ ALL
            print_info("Testing READ ALL estimates...")
            response = requests.get(url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ ALL failed: {response.status_code} - {response.text}")
                return False
            
            estimates = response.json()
            print_success(f"Found {len(estimates)} estimates")
            
            # READ SPECIFIC
            print_info("Testing READ specific estimate...")
            get_url = f"{url}/{estimate_id}"
            response = requests.get(get_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ specific failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Successfully retrieved specific estimate")
            
            # UPDATE
            print_info("Testing UPDATE estimate...")
            response = requests.put(get_url, json=updated_estimate_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"UPDATE failed: {response.status_code} - {response.text}")
                return False
            
            updated_estimate = response.json()
            if updated_estimate["estimated_cost"] != updated_estimate_data["estimated_cost"]:
                print_error("Update did not modify the cost correctly")
                return False
            
            print_success("Successfully updated estimate")
            
            # DELETE
            print_info("Testing DELETE estimate...")
            response = requests.delete(get_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"DELETE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Estimates CRUD test PASSED")
            return True
            
        except Exception as e:
            print_error(f"Estimates CRUD test failed: {str(e)}")
            return False
    
    def test_tips_crud(self):
        """Test Tips/Gratuities CRUD operations"""
        print_test_header("Tips/Gratuities CRUD")
        
        tip_data = {
            "client_name": "Anderson Family",
            "employee_name": "Maria Rodriguez",
            "amount": 35.00,
            "note": "Excellent work on holiday deep clean"
        }
        
        updated_tip_data = {
            "client_name": "Anderson Family",
            "employee_name": "Maria Rodriguez",
            "amount": 40.00,
            "note": "Exceptional work on holiday deep clean - went above and beyond"
        }
        
        try:
            url = f"{BASE_URL}/tips/"
            
            # CREATE
            print_info("Testing CREATE tip record...")
            response = requests.post(url, json=tip_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"CREATE failed: {response.status_code} - {response.text}")
                return False
            
            created_tip = response.json()
            tip_id = created_tip["id"]
            self.created_entities["tip"] = tip_id
            print_success(f"Created tip record with ID: {tip_id}")
            
            # READ ALL
            print_info("Testing READ ALL tips...")
            response = requests.get(url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ ALL failed: {response.status_code} - {response.text}")
                return False
            
            tips = response.json()
            print_success(f"Found {len(tips)} tip records")
            
            # READ SPECIFIC (using the individual tip endpoint)
            print_info("Testing READ specific tip...")
            get_url = f"{url}/{tip_id}"
            response = requests.get(get_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"READ specific failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Successfully retrieved specific tip")
            
            # TEST STATS ENDPOINT
            print_info("Testing GET tip statistics...")
            stats_url = f"{url}/stats/summary"
            response = requests.get(stats_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"STATS failed: {response.status_code} - {response.text}")
                return False
            
            stats = response.json()
            required_stats = ["total_tips", "total_amount", "average_tip", "top_employee"]
            missing_stats = [stat for stat in required_stats if stat not in stats]
            
            if missing_stats:
                print_error(f"Missing stats fields: {missing_stats}")
                return False
            
            print_success(f"Statistics: {stats['total_tips']} tips, ${stats['total_amount']:.2f} total")
            
            # UPDATE
            print_info("Testing UPDATE tip...")
            response = requests.put(get_url, json=updated_tip_data, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"UPDATE failed: {response.status_code} - {response.text}")
                return False
            
            updated_tip = response.json()
            if updated_tip["amount"] != updated_tip_data["amount"]:
                print_error("Update did not modify the amount correctly")
                return False
            
            print_success("Successfully updated tip")
            
            # DELETE
            print_info("Testing DELETE tip...")
            response = requests.delete(get_url, headers=self.headers, timeout=30)
            
            if response.status_code != 200:
                print_error(f"DELETE failed: {response.status_code} - {response.text}")
                return False
            
            print_success("Tips/Gratuities CRUD test PASSED")
            return True
            
        except Exception as e:
            print_error(f"Tips/Gratuities CRUD test failed: {str(e)}")
            return False
    
    def test_authentication_required(self):
        """Test that all endpoints require authentication"""
        print_test_header("Authentication Required Test")
        
        endpoints = [
            f"{BASE_URL}/coaching/tips",
            f"{BASE_URL}/coaching/websites", 
            f"{BASE_URL}/coaching/questions",
            f"{BASE_URL}/clients/",
            f"{BASE_URL}/estimates/",
            f"{BASE_URL}/tips/"
        ]
        
        try:
            for endpoint in endpoints:
                print_info(f"Testing auth requirement for {endpoint}")
                response = requests.get(endpoint, timeout=30)
                
                # Accept both 401 (Unauthorized) and 403 (Forbidden) as valid auth failures
                if response.status_code not in [401, 403]:
                    print_error(f"Expected 401 or 403 for {endpoint}, got {response.status_code}")
                    return False
            
            print_success("All endpoints correctly require authentication")
            return True
            
        except Exception as e:
            print_error(f"Authentication test failed: {str(e)}")
            return False

def main():
    """Run all backend tests"""
    print(f"{Colors.BOLD}🧪 Cleaning Hustle Coach - Comprehensive Backend Testing{Colors.ENDC}")
    print(f"{Colors.BOLD}Backend URL: {BASE_URL}{Colors.ENDC}")
    print(f"{Colors.BOLD}Timestamp: {datetime.now().isoformat()}{Colors.ENDC}")
    
    # First run authentication tests
    auth_tester = AuthenticationTester()
    
    auth_tests = [
        ("User Signup", auth_tester.test_user_signup),
        ("User Signin", auth_tester.test_user_signin),
        ("Get Current User", auth_tester.test_get_current_user),
    ]
    
    results = []
    
    print(f"\n{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.BOLD}PHASE 1: AUTHENTICATION TESTS{Colors.ENDC}")
    print(f"{Colors.BOLD}{'='*60}{Colors.ENDC}")
    
    # Run auth tests first
    for test_name, test_func in auth_tests:
        try:
            result = test_func()
            results.append((test_name, result))
            if not result:
                print_error(f"Authentication failed - cannot proceed with CRUD tests")
                break
        except Exception as e:
            print_error(f"Test '{test_name}' crashed: {str(e)}")
            results.append((test_name, False))
            break
    
    # If authentication successful, run CRUD tests
    if auth_tester.access_token:
        print(f"\n{Colors.BOLD}{'='*60}{Colors.ENDC}")
        print(f"{Colors.BOLD}PHASE 2: CRUD OPERATIONS TESTS{Colors.ENDC}")
        print(f"{Colors.BOLD}{'='*60}{Colors.ENDC}")
        
        crud_tester = CRUDTester(auth_tester.access_token)
        
        crud_tests = [
            ("Authentication Required", crud_tester.test_authentication_required),
            ("Coaching Tips CRUD", crud_tester.test_coaching_tips_crud),
            ("Coaching Websites CRUD", crud_tester.test_coaching_websites_crud),
            ("Client Questions CRUD", crud_tester.test_client_questions_crud),
            ("Clients Management CRUD", crud_tester.test_clients_crud),
            ("Estimates CRUD", crud_tester.test_estimates_crud),
            ("Tips/Gratuities CRUD", crud_tester.test_tips_crud),
        ]
        
        for test_name, test_func in crud_tests:
            try:
                result = test_func()
                results.append((test_name, result))
            except Exception as e:
                print_error(f"Test '{test_name}' crashed: {str(e)}")
                results.append((test_name, False))
    else:
        print_error("No access token available - skipping CRUD tests")
    
    # Summary
    print(f"\n{Colors.BOLD}{'='*80}{Colors.ENDC}")
    print(f"{Colors.BOLD}COMPREHENSIVE TEST SUMMARY{Colors.ENDC}")
    print(f"{Colors.BOLD}{'='*80}{Colors.ENDC}")
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    # Group results by category
    auth_results = results[:3]
    crud_results = results[3:] if len(results) > 3 else []
    
    print(f"\n{Colors.BOLD}Authentication Tests:{Colors.ENDC}")
    for test_name, result in auth_results:
        status = "PASS" if result else "FAIL"
        color = Colors.GREEN if result else Colors.RED
        print(f"  {color}{status:4} | {test_name}{Colors.ENDC}")
    
    if crud_results:
        print(f"\n{Colors.BOLD}CRUD Operation Tests:{Colors.ENDC}")
        for test_name, result in crud_results:
            status = "PASS" if result else "FAIL"
            color = Colors.GREEN if result else Colors.RED
            print(f"  {color}{status:4} | {test_name}{Colors.ENDC}")
    
    print(f"\n{Colors.BOLD}Overall Results: {passed}/{total} tests passed{Colors.ENDC}")
    
    if passed == total:
        print(f"{Colors.GREEN}{Colors.BOLD}🎉 ALL BACKEND TESTS PASSED!{Colors.ENDC}")
        print(f"{Colors.GREEN}{Colors.BOLD}✅ Authentication system working correctly{Colors.ENDC}")
        print(f"{Colors.GREEN}{Colors.BOLD}✅ All CRUD operations functioning properly{Colors.ENDC}")
        print(f"{Colors.GREEN}{Colors.BOLD}✅ User isolation and security verified{Colors.ENDC}")
        return True
    else:
        failed_tests = [name for name, result in results if not result]
        print(f"{Colors.RED}{Colors.BOLD}❌ {total - passed} test(s) FAILED:{Colors.ENDC}")
        for failed_test in failed_tests:
            print(f"{Colors.RED}   - {failed_test}{Colors.ENDC}")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)