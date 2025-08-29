document.addEventListener("DOMContentLoaded", function() {
    const preloader = document.getElementById('preloader');
    const profileData = document.getElementById('profileData');

    async function loadProfile() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));

        if (!currentUser) {
            alert('Пользователь не авторизован. Пожалуйста, войдите в систему.');
            window.location.href = '/sign-in';
            return;
        }

        try {
            preloader.style.display = 'flex';
            const response = await fetch(`/users/${currentUser.id}`);
            if (!response.ok) {
                throw new Error('Сеть перестала быть доступна');
            }
            const user = await response.json();
            displayProfile(user);
        } catch (error) {
            console.error('Ошибка:', error);
            profileData.innerHTML += '<div class="error">⚠ Что-то пошло не так</div>';
        } finally {
            preloader.style.display = 'none';
        }
    }

    function displayProfile(user) {
        profileData.innerHTML = `
            <p>Имя пользователя: ${user.name}</p>
            <p>Email: ${user.email}</p>`;
    }
    
    loadProfile();
});