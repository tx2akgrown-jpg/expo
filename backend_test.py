#!/usr/bin/env python3
"""
Backend API Testing Suite for Cleaning Hustle Coach Application
Tests the newly created Invoices, Schedule, and Employees API routes
"""

import requests
import json
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Configuration
BASE_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://mopboss-app.preview.emergentagent.com')
API_BASE = f"{BASE_URL}/api"

class BackendTester:
    def __init__(self):
        self.token = None
        self.user_data = None
        self.test_results = {
            'auth': {'passed': 0, 'failed': 0, 'errors': []},
            'invoices': {'passed': 0, 'failed': 0, 'errors': []},
            'schedule': {'passed': 0, 'failed': 0, 'errors': []},
            'employees': {'passed': 0, 'failed': 0, 'errors': []}
        }
        
    def log_result(self, category, test_name, success, error_msg=None):
        """Log test result"""
        if success:
            self.test_results[category]['passed'] += 1
            print(f"✅ {test_name}")
        else:
            self.test_results[category]['failed'] += 1
            self.test_results[category]['errors'].append(f"{test_name}: {error_msg}")
            print(f"❌ {test_name}: {error_msg}")
    
    def make_request(self, method, endpoint, data=None, headers=None):
        """Make HTTP request with error handling"""
        url = f"{API_BASE}{endpoint}"
        
        if headers is None:
            headers = {}
        
        if self.token:
            headers['Authorization'] = f"Bearer {self.token}"
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)
            
            return response
        except Exception as e:
            return None, str(e)
    
    def test_authentication(self):
        """Test authentication endpoints"""
        print("\n🔐 Testing Authentication...")
        
        # Test signup
        signup_data = {
            "name": "Sarah Johnson",
            "email": f"sarah.johnson.{datetime.now().timestamp()}@cleaningbusiness.com",
            "password": "SecurePass123!",
            "business_name": "Sarah's Sparkling Cleaners"
        }
        
        response = self.make_request('POST', '/auth/signup', signup_data)
        if response and response.status_code == 200:
            data = response.json()
            self.token = data.get('access_token')
            self.user_data = data.get('user')
            self.log_result('auth', 'User Signup', True)
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            if response:
                error_msg += f", Response: {response.text}"
            self.log_result('auth', 'User Signup', False, error_msg)
            return False
        
        # Test get current user
        response = self.make_request('GET', '/auth/me')
        if response and response.status_code == 200:
            self.log_result('auth', 'Get Current User', True)
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            self.log_result('auth', 'Get Current User', False, error_msg)
        
        return True
    
    def test_invoices_api(self):
        """Test Invoices CRUD operations"""
        print("\n💰 Testing Invoices API...")
        
        if not self.token:
            self.log_result('invoices', 'Authentication Required', False, "No auth token available")
            return
        
        # Test data
        invoice_data = {
            "client_name": "Premium Office Complex",
            "amount": 450.00,
            "due_date": (datetime.now() + timedelta(days=30)).isoformat(),
            "services": ["Deep cleaning", "Window washing", "Carpet cleaning"],
            "payment_method": "auto_payment"
        }
        
        created_invoice_id = None
        
        # 1. Create Invoice (POST /api/invoices/)
        response = self.make_request('POST', '/invoices/', invoice_data)
        if response and response.status_code == 200:
            created_invoice = response.json()
            created_invoice_id = created_invoice.get('id')
            if created_invoice.get('invoice_number') and created_invoice.get('client_name') == invoice_data['client_name']:
                self.log_result('invoices', 'Create Invoice', True)
            else:
                self.log_result('invoices', 'Create Invoice', False, "Missing required fields in response")
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            if response:
                error_msg += f", Response: {response.text}"
            self.log_result('invoices', 'Create Invoice', False, error_msg)
        
        # 2. Get All Invoices (GET /api/invoices/)
        response = self.make_request('GET', '/invoices/')
        if response and response.status_code == 200:
            invoices = response.json()
            if isinstance(invoices, list) and len(invoices) > 0:
                self.log_result('invoices', 'Get All Invoices', True)
            else:
                self.log_result('invoices', 'Get All Invoices', False, "No invoices returned or invalid format")
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            self.log_result('invoices', 'Get All Invoices', False, error_msg)
        
        if created_invoice_id:
            # 3. Get Specific Invoice (GET /api/invoices/{id})
            response = self.make_request('GET', f'/invoices/{created_invoice_id}')
            if response and response.status_code == 200:
                invoice = response.json()
                if invoice.get('id') == created_invoice_id:
                    self.log_result('invoices', 'Get Specific Invoice', True)
                else:
                    self.log_result('invoices', 'Get Specific Invoice', False, "Invoice ID mismatch")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('invoices', 'Get Specific Invoice', False, error_msg)
            
            # 4. Update Invoice (PUT /api/invoices/{id})
            update_data = {
                "client_name": "Premium Office Complex - Updated",
                "amount": 475.00,
                "due_date": (datetime.now() + timedelta(days=35)).isoformat(),
                "services": ["Deep cleaning", "Window washing", "Carpet cleaning", "Floor waxing"],
                "payment_method": "manual"
            }
            
            response = self.make_request('PUT', f'/invoices/{created_invoice_id}', update_data)
            if response and response.status_code == 200:
                updated_invoice = response.json()
                if updated_invoice.get('amount') == 475.00:
                    self.log_result('invoices', 'Update Invoice', True)
                else:
                    self.log_result('invoices', 'Update Invoice', False, "Update not reflected")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('invoices', 'Update Invoice', False, error_msg)
            
            # 5. Update Invoice Status (PATCH /api/invoices/{id}/status)
            status_data = {"status": "paid", "paid_date": datetime.now().isoformat()}
            
            response = self.make_request('PATCH', f'/invoices/{created_invoice_id}/status', status_data)
            if response and response.status_code == 200:
                updated_invoice = response.json()
                if updated_invoice.get('status') == 'paid':
                    self.log_result('invoices', 'Update Invoice Status', True)
                else:
                    self.log_result('invoices', 'Update Invoice Status', False, "Status not updated")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('invoices', 'Update Invoice Status', False, error_msg)
            
            # 6. Delete Invoice (DELETE /api/invoices/{id})
            response = self.make_request('DELETE', f'/invoices/{created_invoice_id}')
            if response and response.status_code == 200:
                result = response.json()
                if "deleted successfully" in result.get('message', ''):
                    self.log_result('invoices', 'Delete Invoice', True)
                else:
                    self.log_result('invoices', 'Delete Invoice', False, "Unexpected delete response")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('invoices', 'Delete Invoice', False, error_msg)
    
    def test_schedule_api(self):
        """Test Schedule CRUD operations"""
        print("\n📅 Testing Schedule API...")
        
        if not self.token:
            self.log_result('schedule', 'Authentication Required', False, "No auth token available")
            return
        
        # Test data
        job_data = {
            "client_name": "Downtown Medical Center",
            "address": "123 Medical Plaza, Suite 400",
            "date": (datetime.now() + timedelta(days=7)).isoformat(),
            "time": "09:00",
            "duration": 3,
            "assigned_employee": "Maria Rodriguez",
            "services": ["Office cleaning", "Restroom sanitization", "Trash removal"]
        }
        
        created_job_id = None
        
        # 1. Create Scheduled Job (POST /api/schedule/)
        response = self.make_request('POST', '/schedule/', job_data)
        if response and response.status_code == 200:
            created_job = response.json()
            created_job_id = created_job.get('id')
            if created_job.get('client_name') == job_data['client_name']:
                self.log_result('schedule', 'Create Scheduled Job', True)
            else:
                self.log_result('schedule', 'Create Scheduled Job', False, "Missing required fields in response")
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            if response:
                error_msg += f", Response: {response.text}"
            self.log_result('schedule', 'Create Scheduled Job', False, error_msg)
        
        # 2. Get All Scheduled Jobs (GET /api/schedule/)
        response = self.make_request('GET', '/schedule/')
        if response and response.status_code == 200:
            jobs = response.json()
            if isinstance(jobs, list) and len(jobs) > 0:
                self.log_result('schedule', 'Get All Scheduled Jobs', True)
            else:
                self.log_result('schedule', 'Get All Scheduled Jobs', False, "No jobs returned or invalid format")
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            self.log_result('schedule', 'Get All Scheduled Jobs', False, error_msg)
        
        if created_job_id:
            # 3. Get Specific Job (GET /api/schedule/{id})
            response = self.make_request('GET', f'/schedule/{created_job_id}')
            if response and response.status_code == 200:
                job = response.json()
                if job.get('id') == created_job_id:
                    self.log_result('schedule', 'Get Specific Job', True)
                else:
                    self.log_result('schedule', 'Get Specific Job', False, "Job ID mismatch")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('schedule', 'Get Specific Job', False, error_msg)
            
            # 4. Update Job (PUT /api/schedule/{id})
            update_data = {
                "client_name": "Downtown Medical Center - Updated",
                "address": "123 Medical Plaza, Suite 400-401",
                "date": (datetime.now() + timedelta(days=8)).isoformat(),
                "time": "10:00",
                "duration": 4,
                "assigned_employee": "Maria Rodriguez",
                "services": ["Office cleaning", "Restroom sanitization", "Trash removal", "Floor mopping"]
            }
            
            response = self.make_request('PUT', f'/schedule/{created_job_id}', update_data)
            if response and response.status_code == 200:
                updated_job = response.json()
                if updated_job.get('duration') == 4:
                    self.log_result('schedule', 'Update Job', True)
                else:
                    self.log_result('schedule', 'Update Job', False, "Update not reflected")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('schedule', 'Update Job', False, error_msg)
            
            # 5. Update Job Status (PATCH /api/schedule/{id}/status)
            status_data = {"status": "in_progress"}
            
            response = self.make_request('PATCH', f'/schedule/{created_job_id}/status', status_data)
            if response and response.status_code == 200:
                updated_job = response.json()
                if updated_job.get('status') == 'in_progress':
                    self.log_result('schedule', 'Update Job Status', True)
                else:
                    self.log_result('schedule', 'Update Job Status', False, "Status not updated")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('schedule', 'Update Job Status', False, error_msg)
            
            # 6. Delete Job (DELETE /api/schedule/{id})
            response = self.make_request('DELETE', f'/schedule/{created_job_id}')
            if response and response.status_code == 200:
                result = response.json()
                if "deleted successfully" in result.get('message', ''):
                    self.log_result('schedule', 'Delete Job', True)
                else:
                    self.log_result('schedule', 'Delete Job', False, "Unexpected delete response")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('schedule', 'Delete Job', False, error_msg)
    
    def test_employees_api(self):
        """Test Employees CRUD operations"""
        print("\n👥 Testing Employees API...")
        
        if not self.token:
            self.log_result('employees', 'Authentication Required', False, "No auth token available")
            return
        
        # Test data
        employee_data = {
            "name": "Carlos Martinez",
            "email": "carlos.martinez@cleaningteam.com",
            "role": "cleaner",
            "permissions": ["view_schedule", "update_job_status"],
            "hourly_rate": 18.50,
            "phone": "+1-555-0123"
        }
        
        created_employee_id = None
        
        # 1. Create Employee (POST /api/employees/)
        response = self.make_request('POST', '/employees/', employee_data)
        if response and response.status_code == 200:
            created_employee = response.json()
            created_employee_id = created_employee.get('id')
            if created_employee.get('name') == employee_data['name']:
                self.log_result('employees', 'Create Employee', True)
            else:
                self.log_result('employees', 'Create Employee', False, "Missing required fields in response")
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            if response:
                error_msg += f", Response: {response.text}"
            self.log_result('employees', 'Create Employee', False, error_msg)
        
        # 2. Get All Employees (GET /api/employees/)
        response = self.make_request('GET', '/employees/')
        if response and response.status_code == 200:
            employees = response.json()
            if isinstance(employees, list) and len(employees) > 0:
                self.log_result('employees', 'Get All Employees', True)
            else:
                self.log_result('employees', 'Get All Employees', False, "No employees returned or invalid format")
        else:
            error_msg = f"Status: {response.status_code if response else 'No response'}"
            self.log_result('employees', 'Get All Employees', False, error_msg)
        
        if created_employee_id:
            # 3. Get Specific Employee (GET /api/employees/{id})
            response = self.make_request('GET', f'/employees/{created_employee_id}')
            if response and response.status_code == 200:
                employee = response.json()
                if employee.get('id') == created_employee_id:
                    self.log_result('employees', 'Get Specific Employee', True)
                else:
                    self.log_result('employees', 'Get Specific Employee', False, "Employee ID mismatch")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('employees', 'Get Specific Employee', False, error_msg)
            
            # 4. Update Employee (PUT /api/employees/{id})
            update_data = {
                "name": "Carlos Martinez Sr.",
                "email": "carlos.martinez.sr@cleaningteam.com",
                "role": "supervisor",
                "permissions": ["view_schedule", "update_job_status", "manage_team"],
                "hourly_rate": 22.00,
                "phone": "+1-555-0123"
            }
            
            response = self.make_request('PUT', f'/employees/{created_employee_id}', update_data)
            if response and response.status_code == 200:
                updated_employee = response.json()
                if updated_employee.get('hourly_rate') == 22.00:
                    self.log_result('employees', 'Update Employee', True)
                else:
                    self.log_result('employees', 'Update Employee', False, "Update not reflected")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('employees', 'Update Employee', False, error_msg)
            
            # 5. Delete Employee (DELETE /api/employees/{id})
            response = self.make_request('DELETE', f'/employees/{created_employee_id}')
            if response and response.status_code == 200:
                result = response.json()
                if "deleted successfully" in result.get('message', ''):
                    self.log_result('employees', 'Delete Employee', True)
                else:
                    self.log_result('employees', 'Delete Employee', False, "Unexpected delete response")
            else:
                error_msg = f"Status: {response.status_code if response else 'No response'}"
                self.log_result('employees', 'Delete Employee', False, error_msg)
    
    def print_summary(self):
        """Print test summary"""
        print("\n" + "="*60)
        print("🧪 BACKEND API TEST SUMMARY")
        print("="*60)
        
        total_passed = 0
        total_failed = 0
        
        for category, results in self.test_results.items():
            passed = results['passed']
            failed = results['failed']
            total_passed += passed
            total_failed += failed
            
            status = "✅ PASS" if failed == 0 else "❌ FAIL"
            print(f"{category.upper():12} | {status} | {passed} passed, {failed} failed")
            
            if results['errors']:
                for error in results['errors']:
                    print(f"             └─ {error}")
        
        print("-" * 60)
        print(f"TOTAL RESULTS: {total_passed} passed, {total_failed} failed")
        
        if total_failed == 0:
            print("🎉 ALL TESTS PASSED!")
        else:
            print(f"⚠️  {total_failed} TESTS FAILED - Review errors above")
        
        return total_failed == 0

def main():
    """Run all backend tests"""
    print("🚀 Starting Backend API Tests for Cleaning Hustle Coach")
    print(f"Testing against: {API_BASE}")
    
    tester = BackendTester()
    
    # Run authentication first
    if not tester.test_authentication():
        print("❌ Authentication failed - cannot proceed with other tests")
        return False
    
    # Run API tests
    tester.test_invoices_api()
    tester.test_schedule_api()
    tester.test_employees_api()
    
    # Print summary
    return tester.print_summary()

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)