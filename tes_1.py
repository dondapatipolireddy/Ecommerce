from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def test_login_page():

    driver=webdriver.Chrome()

    wait=WebDriverWait(driver,10)

    try  :
        print("1")
        driver.get("http://localhost:3000")
        print("2")
        assert "React App" in driver.title
        print("3")
        clickable_link=wait.until(
            EC.element_to_be_clickable(
                (By.XPATH,"//a[@href='/Login']")
            )
        )
        print("4")
        clickable_link.click()
        print("5")
        email=wait.until(
            EC.visibility_of_element_located(
                (By.NAME,'email')
            )
        )
        print('6')
        email.send_keys("dd123@gamil.com")
        print("7")
        password=wait.until(
            EC.visibility_of_element_located(
                (By.NAME,'password')
            )
        )
        print("8")
        password.send_keys("dd123@gamil.com")
        print("9")
        sign_in_button=wait.until(
            EC.element_to_be_clickable(
                (By.XPATH,"//button")
            )
        )
        print("button found")
        print("Butto text:",sign_in_button.text)
        print("button enabled:",sign_in_button.is_enabled())
        sign_in_button.click()

        print("10")
        sign_in_button.click()
    finally:
        driver.quit()



# from selenium import webdriver
# from selenium.webdriver.common.by import By
# from selenium.webdriver.support.ui import WebDriverWait
# from selenium.webdriver.support import expected_conditions as EC
# print("1")
# def test_Login():
   
#     driver=webdriver.Chrome()
#     Wait=WebDriverWait(driver,10)
#     try:
#         driver.get("http://localhost:3000")
#         print("2")
#         assert "React App" in driver.title
#         print('3')
#         clickable=Wait.until(
#             EC.element_to_be_clickable(
#                 (By.XPATH,"//a[@href='/Login']")
#             )
#         ) 
#         clickable.click()
#         print('4')

#         email=Wait.until(
#             EC.visibility_of_element_located(
#                 (By.NAME,"email")
#             )
#         )
#         email.clear()
#         email.send_keys("dd123@gamil.com")

#         password=Wait.until(
#             EC.visibility_of_element_located(
#                 (By.NAME,"password")
#             )
#         )
#         password.clear()
#         password.send_keys("dd123@gamil.com")
#         sign=Wait.until(
#             EC.element_to_be_clickable(
#                 (By.XPATH,"//button")
#             )
#         )

#         print("sign",sign.text)
#         print("sign enabled",sign.is_enabled())
#         sign.click()

#         logout=Wait.until(
#             EC.visibility_of_element_located(
#                 (By.XPATH,"//a[@href='/Logout']")
#             )
#         )
#         assert logout.is_displayed()
#         print("logging is successfull")
#     finally:
#         driver.quit()


# from asyncio import wait
# from selenium.webdriver.chrome.service import Service
# from selenium import webdriver
# from selenium.webdriver.common.by import By
# from selenium.webdriver.support.ui import WebDriverWait
# from selenium.webdriver.support import expected_conditions as EC
# print("1")
# def test_Login():
#     service=Service(r".\chromedriver\chromedriver.exe")
#     driver=webdriver.Chrome(service=service)
#     Web=WebDriverWait(driver,10)
#     try:
#         driver.get("http://localhost:3000")
#         print("2")
#         assert "React App" in driver.title
#         print('3')
#         clickable=wait.until(
#             EC.element_to_be_clickable(
#                 (By.XPATH,"//a[@href='/Login']")
#             )
#         ) 
#         clickable.click()
#         print('4')

#         email=wait.until(
#             EC.visibility_of_element_located(
#                 (By.NAME,"email")
#             )
#         )
#         email.clear()
#         email.send_keys("dd123@gamil.com")

#         password=wait.until(
#             EC.visibility_of_element_located(
#                 (By.NAME,"password")
#             )
#         )
#         password.clear()
#         password.send_keys("dd123@gamil.com")
#         sign=wait.until(
#             EC.element_to_be_clickable(
#                 (By.XPATH,"//button")
#             )
#         )

#         print("sign",sign.text)
#         print("sign enabled",sign.is_enabled())
#         sign.click()
#     finally:
#         driver.quit()



       


       

