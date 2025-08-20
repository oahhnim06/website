function login() {
     const account = {
        "Nguyen Minh Hao": {
            password: "haodeptrai",
            role: "admin",
            profile: {
                name: "Nguyen Minh Hào",
                SDT: "012392193",
                email: "nguyenminhao2006@gmail.com",
                cccd: "0890000000",
            }
        },
        "user1": {
            password: "130706",
            role: "user",
            profile: {
                name: "user1",
                SDT: "012392193",
                email: "nguyenminhao2006@gmail.com",
                cccd: "0890000000",
                room: "101",
                start: "1/8/2025",
                Status: "Đang thuê",
                price: "3.500.000/tháng"
            }
        },
        "user2": {
            password: "tuitenhao",
            role: "user",
            profile: {
                name: "user2",
                SDT: "012392193",
                email: "2006@gmail.com",
                cccd: "0890000000",
                room: "202",
                start: "1/8/2025",
                Status: "Đang thuê",
                price: "3.000.000/tháng"
            }
        },
        "user3": {
            password: "haoxyze",
            role: "user",
            profile: {
                name: "user3",
                SDT: "012392193",
                email: "6@gmail.com",
                cccd: "0890000000",
                room: "103",
                start: "1/8/2025",
                Status: "Đang thuê",
                price: "2.500.000/tháng"
            }
        }
    };
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errormsg = document.getElementById('error-msg');
    
    if(account[username] && account[username].password ===password) {
        errormsg.style.display = "none";
        alert("Đăng nhập thành công");
        localStorage.setItem("username",username);
        localStorage.setItem("role", account[username].role);
        localStorage.setItem("profile", JSON.stringify(account[username].profile));
        if(account[username].role === "admin"){
            window.location.href = "admin.html";
        } else {
            window.location.href = "home.html";
        }
    } else {
        errormsg.style.display ="block";
        errormsg.innerHTML="sai tên hoặc mật khẩu";
    }
}

