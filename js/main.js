
function convertValue() {
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if (dollar < 0) {
        result.innerHTML = "Enter a postive number"
        return false;
    }
    else if (dollar == "") {
        result.innerHTML = "Enter a value"
        return false;
    } else if (dollar == 0) {
        result.innerHTML = "Enter a number larger than zero"
        return false;
    } else if (isNaN(dollar)) {
        result.innerHTML = "Enter a number not text"
        return false;
    }
    result.innerHTML = dollar * 54 + " EGP"
    return false;
}