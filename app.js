function displayUsers(users){
    const container = document.getElementById('users-container');
    container.innerHTML = ''; // Clear existing content
    users.forEach(user => {
        const userDiv = document.createElement('div');
        userDiv.innerHTML = `
            <h3>${user.name}</h3>
            <p>Email: ${user.email}</p>
            <p>Username: ${user.username}</p>
            <hr>
        `;
        container.appendChild(userDiv);
    });
}

async function fetchUsers(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        displayUsers(users);
        console.log(users);
    } catch (error) {
        const container = document.getElementById('users-container');
        container.innerHTML = '<p>Error fetching user data. Please try again later.</p>';
        console.error('Error fetching users:', error);
    }
}

fetchUsers();   