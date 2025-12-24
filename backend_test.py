#!/usr/bin/env python3
"""
Backend API Testing for Virat Kohli Portfolio
Tests all backend endpoints with comprehensive validation
"""

import requests
import json
import time
from datetime import datetime
import sys
import os

# Get backend URL from environment
BACKEND_URL = "https://virat-showcase.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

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

def test_health_check():
    """Test GET /api/ endpoint"""
    print_test_header("Health Check")
    
    try:
        start_time = time.time()
        response = requests.get(f"{API_BASE}/", timeout=10)
        response_time = time.time() - start_time
        
        print_info(f"URL: {API_BASE}/")
        print_info(f"Response time: {response_time:.2f}s")
        print_info(f"Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print_info(f"Response: {data}")
            
            if data.get("message") == "Hello World":
                print_success("Health check passed - correct response received")
                if response_time < 2:
                    print_success("Response time within acceptable limits")
                else:
                    print_warning(f"Response time ({response_time:.2f}s) exceeds 2 seconds")
                return True
            else:
                print_error(f"Unexpected response: {data}")
                return False
        else:
            print_error(f"Health check failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Health check failed with exception: {str(e)}")
        return False

def test_fan_message_submission():
    """Test POST /api/fan-messages with valid data"""
    print_test_header("Fan Message Submission")
    
    test_data = {
        "name": "Rohit Sharma",
        "email": "rohit@test.com",
        "message": "Virat, you are an inspiration to millions! Keep going strong!"
    }
    
    try:
        start_time = time.time()
        response = requests.post(
            f"{API_BASE}/fan-messages",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        response_time = time.time() - start_time
        
        print_info(f"URL: {API_BASE}/fan-messages")
        print_info(f"Request data: {test_data}")
        print_info(f"Response time: {response_time:.2f}s")
        print_info(f"Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print_info(f"Response: {data}")
            
            # Validate response structure
            if (data.get("success") and 
                data.get("message") == "Message received successfully" and
                "data" in data and
                "id" in data["data"] and
                "created_at" in data["data"]):
                
                print_success("Fan message submission successful")
                print_success(f"Message ID: {data['data']['id']}")
                print_success(f"Created at: {data['data']['created_at']}")
                
                if response_time < 2:
                    print_success("Response time within acceptable limits")
                else:
                    print_warning(f"Response time ({response_time:.2f}s) exceeds 2 seconds")
                
                return True, data["data"]["id"]
            else:
                print_error(f"Invalid response structure: {data}")
                return False, None
        else:
            print_error(f"Fan message submission failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print_error(f"Fan message submission failed with exception: {str(e)}")
        return False, None

def test_retrieve_fan_messages(expected_message_id=None):
    """Test GET /api/fan-messages"""
    print_test_header("Retrieve Fan Messages")
    
    try:
        start_time = time.time()
        response = requests.get(f"{API_BASE}/fan-messages", timeout=10)
        response_time = time.time() - start_time
        
        print_info(f"URL: {API_BASE}/fan-messages")
        print_info(f"Response time: {response_time:.2f}s")
        print_info(f"Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print_info(f"Response structure: success={data.get('success')}, data_count={len(data.get('data', []))}")
            
            if data.get("success") and "data" in data:
                messages = data["data"]
                print_success(f"Retrieved {len(messages)} fan messages")
                
                # Check if our test message is in the list
                if expected_message_id:
                    found_message = False
                    for msg in messages:
                        if msg.get("id") == expected_message_id:
                            found_message = True
                            print_success(f"Found test message with ID: {expected_message_id}")
                            print_info(f"Message details: {msg}")
                            break
                    
                    if not found_message:
                        print_warning(f"Test message with ID {expected_message_id} not found in results")
                
                # Validate message structure
                if messages:
                    sample_msg = messages[0]
                    required_fields = ["id", "name", "email", "message", "created_at"]
                    missing_fields = [field for field in required_fields if field not in sample_msg]
                    
                    if not missing_fields:
                        print_success("Message structure validation passed")
                    else:
                        print_error(f"Missing fields in message structure: {missing_fields}")
                
                if response_time < 2:
                    print_success("Response time within acceptable limits")
                else:
                    print_warning(f"Response time ({response_time:.2f}s) exceeds 2 seconds")
                
                return True, len(messages)
            else:
                print_error(f"Invalid response structure: {data}")
                return False, 0
        else:
            print_error(f"Retrieve fan messages failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, 0
            
    except requests.exceptions.RequestException as e:
        print_error(f"Retrieve fan messages failed with exception: {str(e)}")
        return False, 0

def test_fan_messages_count():
    """Test GET /api/fan-messages/count"""
    print_test_header("Fan Messages Count")
    
    try:
        start_time = time.time()
        response = requests.get(f"{API_BASE}/fan-messages/count", timeout=10)
        response_time = time.time() - start_time
        
        print_info(f"URL: {API_BASE}/fan-messages/count")
        print_info(f"Response time: {response_time:.2f}s")
        print_info(f"Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print_info(f"Response: {data}")
            
            if data.get("success") and "count" in data:
                count = data["count"]
                print_success(f"Fan messages count: {count}")
                
                if response_time < 2:
                    print_success("Response time within acceptable limits")
                else:
                    print_warning(f"Response time ({response_time:.2f}s) exceeds 2 seconds")
                
                return True, count
            else:
                print_error(f"Invalid response structure: {data}")
                return False, 0
        else:
            print_error(f"Fan messages count failed with status {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, 0
            
    except requests.exceptions.RequestException as e:
        print_error(f"Fan messages count failed with exception: {str(e)}")
        return False, 0

def test_invalid_email():
    """Test POST /api/fan-messages with invalid email"""
    print_test_header("Invalid Email Validation")
    
    test_data = {
        "name": "Test User",
        "email": "invalid-email",
        "message": "Test message"
    }
    
    try:
        start_time = time.time()
        response = requests.post(
            f"{API_BASE}/fan-messages",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        response_time = time.time() - start_time
        
        print_info(f"URL: {API_BASE}/fan-messages")
        print_info(f"Request data: {test_data}")
        print_info(f"Response time: {response_time:.2f}s")
        print_info(f"Status code: {response.status_code}")
        
        if response.status_code == 422:
            print_success("Email validation working correctly - 422 status returned")
            data = response.json()
            print_info(f"Validation error response: {data}")
            return True
        elif response.status_code == 200:
            print_error("Email validation failed - invalid email was accepted")
            print_error(f"Response: {response.text}")
            return False
        else:
            print_warning(f"Unexpected status code {response.status_code} for invalid email")
            print_info(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Invalid email test failed with exception: {str(e)}")
        return False

def test_multiple_messages():
    """Test submitting multiple fan messages"""
    print_test_header("Multiple Messages Stress Test")
    
    test_messages = [
        {
            "name": "MS Dhoni",
            "email": "dhoni@test.com",
            "message": "Captain Cool! Your leadership has been phenomenal!"
        },
        {
            "name": "Sachin Tendulkar",
            "email": "sachin@test.com",
            "message": "Keep breaking records, Virat! The nation is proud of you!"
        },
        {
            "name": "Rahul Dravid",
            "email": "rahul@test.com",
            "message": "Your dedication and passion for cricket is inspiring!"
        }
    ]
    
    submitted_ids = []
    initial_count = 0
    
    # Get initial count
    count_success, initial_count = test_fan_messages_count()
    if not count_success:
        print_warning("Could not get initial count, proceeding with test")
    
    # Submit multiple messages
    for i, message_data in enumerate(test_messages, 1):
        print_info(f"Submitting message {i}/3...")
        
        try:
            response = requests.post(
                f"{API_BASE}/fan-messages",
                json=message_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "data" in data:
                    message_id = data["data"]["id"]
                    submitted_ids.append(message_id)
                    print_success(f"Message {i} submitted successfully (ID: {message_id})")
                else:
                    print_error(f"Message {i} submission failed - invalid response structure")
            else:
                print_error(f"Message {i} submission failed with status {response.status_code}")
                
        except requests.exceptions.RequestException as e:
            print_error(f"Message {i} submission failed with exception: {str(e)}")
    
    # Verify count increased
    if count_success:
        final_count_success, final_count = test_fan_messages_count()
        if final_count_success:
            expected_count = initial_count + len(submitted_ids)
            if final_count >= expected_count:
                print_success(f"Count verification passed: {initial_count} -> {final_count}")
            else:
                print_error(f"Count verification failed: expected at least {expected_count}, got {final_count}")
    
    print_info(f"Successfully submitted {len(submitted_ids)}/3 messages")
    return len(submitted_ids) == 3

def run_all_tests():
    """Run all backend tests"""
    print(f"{Colors.BOLD}{Colors.BLUE}")
    print("=" * 80)
    print("VIRAT KOHLI PORTFOLIO - BACKEND API TESTING")
    print("=" * 80)
    print(f"{Colors.ENDC}")
    
    print_info(f"Backend URL: {BACKEND_URL}")
    print_info(f"API Base: {API_BASE}")
    print_info(f"Test started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    test_results = {}
    
    # Test 1: Health Check
    test_results["health_check"] = test_health_check()
    
    # Test 2: Fan Message Submission
    success, message_id = test_fan_message_submission()
    test_results["fan_message_submission"] = success
    
    # Test 3: Retrieve Fan Messages
    success, message_count = test_retrieve_fan_messages(message_id)
    test_results["retrieve_fan_messages"] = success
    
    # Test 4: Fan Messages Count
    success, count = test_fan_messages_count()
    test_results["fan_messages_count"] = success
    
    # Test 5: Invalid Email Test
    test_results["invalid_email_validation"] = test_invalid_email()
    
    # Test 6: Multiple Messages
    test_results["multiple_messages"] = test_multiple_messages()
    
    # Summary
    print(f"\n{Colors.BOLD}{Colors.BLUE}")
    print("=" * 80)
    print("TEST SUMMARY")
    print("=" * 80)
    print(f"{Colors.ENDC}")
    
    passed_tests = sum(1 for result in test_results.values() if result)
    total_tests = len(test_results)
    
    for test_name, result in test_results.items():
        status = "PASS" if result else "FAIL"
        color = Colors.GREEN if result else Colors.RED
        print(f"{color}{status:>6}{Colors.ENDC} - {test_name.replace('_', ' ').title()}")
    
    print(f"\n{Colors.BOLD}Overall Result: {passed_tests}/{total_tests} tests passed{Colors.ENDC}")
    
    if passed_tests == total_tests:
        print_success("All tests passed! Backend API is working correctly.")
        return True
    else:
        print_error(f"{total_tests - passed_tests} test(s) failed. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)