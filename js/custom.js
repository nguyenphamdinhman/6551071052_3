$(document).ready(function() {
    $(".button23").click(function showInfo() {
        $(".container23").toggle();
    });
});

$(document).ready(function() {
    $("#SEND").click(function() {
        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let website = $("#website").val().trim();
        let message = $("#message").val().trim();
        if(!name || !email || !website || !message) {
            alert("Vui lòng nhập thông tin.");
        }
        function checkEmail(email) {
            const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRe.test(email)) {
                alert("Email không hợp lệ.")
                return;
            }
        } 
        alert("Gửi thành công.");
        $("#name").val("");
        $("#email").val("");
        $("#website").val("");
        $("input[name='gender']").prop("checked", false);
        $("#message").val("");
        $("#topic").val("");
    });
});
