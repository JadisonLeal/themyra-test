document.addEventListener('DOMContentLoaded', () => {
            setupProfileForm();
            setupImageUpload();
            loadUserData();
        });

        function setupProfileForm() {
            const saveBtn = document.getElementById('saveBtn');
            const cancelBtn = document.getElementById('cancelBtn');

            saveBtn.addEventListener('click', saveProfile);
            cancelBtn.addEventListener('click', loadUserData);
        }

        function setupImageUpload() {
            const imageUpload = document.getElementById('imageUpload');
            const profileImage = document.getElementById('profileImage');

            imageUpload.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        profileImage.src = e.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        function loadUserData() {
            // Simular carregamento dos dados do usuário
            const userData = getUserData();
            
            document.getElementById('fullName').value = userData.fullName;
            document.getElementById('email').value = userData.email;
            document.getElementById('phone').value = userData.phone;
            document.getElementById('company').value = userData.company;
            document.getElementById('bio').value = userData.bio;
            document.getElementById('profileImage').src = userData.profileImage;
        }

        function getUserData() {
            // Simular dados do usuário - substituir pela chamada real à API
            return JSON.parse(localStorage.getItem('userData') || JSON.stringify({
                fullName: 'João Silva',
                email: 'joao@exemplo.com',
                phone: '+55 (11) 99999-9999',
                company: 'Empresa ABC',
                bio: '',
                profileImage: 'https://via.placeholder.com/150x150/6c757d/ffffff?text=JS'
            }));
        }

        function saveProfile() {
            const formData = {
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                company: document.getElementById('company').value,
                bio: document.getElementById('bio').value,
                profileImage: document.getElementById('profileImage').src
            };

            // Simular salvamento - substituir pela chamada real à API
            const userData = { ...getUserData(), ...formData };
            localStorage.setItem('userData', JSON.stringify(userData));

            // Mostrar toast de sucesso
            const toast = new bootstrap.Toast(document.getElementById('successToast'));
            toast.show();
        }