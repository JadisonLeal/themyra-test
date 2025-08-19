 document.addEventListener('DOMContentLoaded', () => {
            loadDashboardData();
        });

        async function loadDashboardData() {
            try {
                // Simular dados do localStorage ou API
                const scans = getStoredScans();
                
                if (scans.length === 0) {
                    document.getElementById('no-data-message').classList.remove('d-none');
                    return;
                }

                const stats = calculateStats(scans);
                updateStatCards(stats);
                createCharts(stats);

            } catch (error) {
                console.error('Erro ao carregar dados do dashboard:', error);
            }
        }

        function getStoredScans() {
            // Simular dados - substituir pela chamada real à API
            return JSON.parse(localStorage.getItem('scans') || '[]');
        }

        function calculateStats(scans) {
            const total = scans.length;
            const safe = scans.filter(s => s.status === 'safe').length;
            const suspicious = scans.filter(s => s.status === 'suspicious').length;
            const dangerous = scans.filter(s => s.status === 'dangerous').length;

            return { total, safe, suspicious, dangerous };
        }

        function updateStatCards(stats) {
            document.getElementById('total-scans').textContent = stats.total;
            document.getElementById('safe-scans').textContent = stats.safe;
            document.getElementById('suspicious-scans').textContent = stats.suspicious;
            document.getElementById('dangerous-scans').textContent = stats.dangerous;
        }

        function createCharts(stats) {
            // Gráfico de Pizza
            const pieCtx = document.getElementById('pieChart').getContext('2d');
            new Chart(pieCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Seguros', 'Suspeitos', 'Perigosos'],
                    datasets: [{
                        data: [stats.safe, stats.suspicious, stats.dangerous],
                        backgroundColor: ['#198754', '#ffc107', '#dc3545'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });

            // Gráfico de Linha (simulado)
            const lineCtx = document.getElementById('lineChart').getContext('2d');
            new Chart(lineCtx, {
                type: 'line',
                data: {
                    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
                    datasets: [{
                        label: 'Verificações',
                        data: [12, 19, 3, 5, 2, 3, 7],
                        borderColor: '#0d6efd',
                        backgroundColor: 'rgba(13, 110, 253, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }