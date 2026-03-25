import requests
import sys
from datetime import datetime
import json

class HeroSkiSchoolAPITester:
    def __init__(self, base_url="https://peak-lessons.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)}")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    'name': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:200]
                })

            return success, response.json() if success and response.content else {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            self.failed_tests.append({'name': name, 'error': 'Timeout'})
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"❌ Failed - Connection error")
            self.failed_tests.append({'name': name, 'error': 'Connection error'})
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({'name': name, 'error': str(e)})
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "api/",
            200
        )
        return success

    def test_contact_form_submission(self):
        """Test contact form submission"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "message": "This is a test message from automated testing",
            "language": "en"
        }
        
        success, response = self.run_test(
            "Contact Form Submission",
            "POST",
            "api/contact",
            200,
            data=test_data
        )
        return success, response.get('id') if success else None

    def test_booking_form_submission_lesson(self):
        """Test booking form submission for lesson"""
        test_data = {
            "name": "Test Booking User",
            "email": "booking@example.com",
            "phone": "+359888123456",
            "date": "2024-02-15",
            "booking_type": "lesson",
            "lesson_type": "beginner",
            "group_size": "private",
            "language": "en"
        }
        
        success, response = self.run_test(
            "Booking Form Submission (Lesson)",
            "POST",
            "api/booking",
            200,
            data=test_data
        )
        return success, response.get('id') if success else None

    def test_booking_form_submission_rental(self):
        """Test booking form submission for rental"""
        test_data = {
            "name": "Test Rental User",
            "email": "rental@example.com",
            "phone": "+359888123456",
            "date": "2024-02-20",
            "booking_type": "rental",
            "equipment_type": "skis",
            "language": "bg"
        }
        
        success, response = self.run_test(
            "Booking Form Submission (Rental)",
            "POST",
            "api/booking",
            200,
            data=test_data
        )
        return success, response.get('id') if success else None

    def test_get_contact_submissions(self):
        """Test getting contact submissions"""
        success, response = self.run_test(
            "Get Contact Submissions",
            "GET",
            "api/contact-submissions",
            200
        )
        return success

    def test_get_booking_submissions(self):
        """Test getting booking submissions"""
        success, response = self.run_test(
            "Get Booking Submissions",
            "GET",
            "api/booking-submissions",
            200
        )
        return success

    def test_invalid_contact_submission(self):
        """Test invalid contact form submission"""
        test_data = {
            "name": "",  # Empty name
            "email": "invalid-email",  # Invalid email
            "message": "",  # Empty message
            "language": "en"
        }
        
        success, response = self.run_test(
            "Invalid Contact Form Submission",
            "POST",
            "api/contact",
            422,  # Expecting validation error
            data=test_data
        )
        return success

    def test_invalid_booking_submission(self):
        """Test invalid booking form submission"""
        test_data = {
            "name": "",  # Empty name
            "email": "invalid-email",  # Invalid email
            "date": "",  # Empty date
            "booking_type": "invalid_type",  # Invalid booking type
            "language": "en"
        }
        
        success, response = self.run_test(
            "Invalid Booking Form Submission",
            "POST",
            "api/booking",
            422,  # Expecting validation error
            data=test_data
        )
        return success

def main():
    print("🏔️  Starting Hero Ski School API Tests")
    print("=" * 50)
    
    tester = HeroSkiSchoolAPITester()
    
    # Test basic connectivity
    print("\n📡 Testing Basic Connectivity...")
    if not tester.test_root_endpoint():
        print("❌ Root endpoint failed - API may be down")
        return 1
    
    # Test form submissions
    print("\n📝 Testing Form Submissions...")
    contact_success, contact_id = tester.test_contact_form_submission()
    lesson_success, lesson_id = tester.test_booking_form_submission_lesson()
    rental_success, rental_id = tester.test_booking_form_submission_rental()
    
    # Test data retrieval
    print("\n📊 Testing Data Retrieval...")
    tester.test_get_contact_submissions()
    tester.test_get_booking_submissions()
    
    # Test validation
    print("\n🔍 Testing Input Validation...")
    tester.test_invalid_contact_submission()
    tester.test_invalid_booking_submission()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for test in tester.failed_tests:
            error_msg = test.get('error', f'Expected {test.get("expected")}, got {test.get("actual")}')
            print(f"   - {test['name']}: {error_msg}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\n🎯 Success Rate: {success_rate:.1f}%")
    
    if success_rate >= 80:
        print("✅ Backend API tests mostly successful!")
        return 0
    else:
        print("❌ Backend API has significant issues")
        return 1

if __name__ == "__main__":
    sys.exit(main())