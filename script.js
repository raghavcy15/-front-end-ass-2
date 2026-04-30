async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        const users = await response.json();

        let output = "";

        users.forEach(user => {
            output += `
                <div>
                    <h3>${user.name}</h3>
                    <p>Email: ${user.email}</p>
                    <p>City: ${user.address.city}</p>
                    <hr>
                </div>
            `;
        });

        document.getElementById("data").innerHTML = output;

    } catch (error) {
        console.log("Error fetching data:", error);
    }
}

fetchUsers();