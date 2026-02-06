const form1 = document.querySelector(".login-form");

form1.addEventListener("submit", (event) => {
  event.preventDefault();
  const form2 = event.target;
  function addusercredentials(form) {
    //   const o1 = [];
    const o11 = {};
    const email = form.elements.email.value;
    const password = form.elements.password.value;
    if (email === "" || password === "") {
      return console.log("Please fill in all the fields!");
    } else {
      console.log(`email - ${email}, password - ${password}`);
    }
    //   o1.push({
    //       item: {
    //         email: email,
    //         password: password,
    //       },
    //     });
    // Object.assign(o11, email, password);

    o11["email"] = email;
    o11["password"] = password;
    // console.log(JSON.stringify(o1));

    console.log(o11);

    form2.reset();
  }

  addusercredentials(form2);
});

const inputpl = document.querySelectorAll("input");

inputpl.forEach((o) => {
  o.addEventListener("focus", (event) => {
    // event.target.setAttribute("placeholder", "Type area");
    event.target.placeholder="Type area"
  
  });

o.addEventListener("blur", (event) => {
    // event.target.setAttribute("placeholder", "");
    event.target.placeholder=""
  
  });
});

