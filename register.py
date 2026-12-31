from asyncio import wait
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
def test_Register():
    driver=webdriver.Chrome()
    wait=WebDriverWait(driver,10)
    try:
        print('1')
        driver.get("http://localhost:3000")

        print('2')
        assert "React App" in driver.title
        print('4')
        Register=wait.until(
            EC.element_to_be_clickable(
                (By.XPATH,"//a[@href='/Register']")
            )
        )
        Register.click()
        print('5')
        user=wait.until(
                    EC.visibility_of_element_located(
                        (By.NAME,"userName")
                    )
                )
        user.clear()
        user.send_keys("dom")
        email=wait.until(
            EC.visibility_of_element_located(
                (By.NAME,"email")
            )
        )
        email.clear()
        email.send_keys("dd123@gamil.com")
        print('6')
        password=wait.until(
                EC.visibility_of_element_located(
                    (By.NAME,"password")
                )
            )
        password.clear()
        password.send_keys("dd123@gamil.com")

        sign=wait.until(
            EC.element_to_be_clickable(
                (By.XPATH,"//button")
            )
        )
        print("sign found",sign.text)
        print("sign enabled",sign.is_enabled())
        sign.click()
    finally:
        driver.quit()



