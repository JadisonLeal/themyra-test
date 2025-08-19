document.addEventListener('DOMContentLoaded', () => {
            loadHistory();
            setupFilters();
        });

        let allScans = [];
        let filteredScans = [];

        function loadHistory() {
            // Simular carregamento de dados - substituir pela chamada real à API
            allScans = getStoredScans();
            filteredScans = [...allScans];
            renderHistory();
        }

        function getStoredScans() {
            // Simular dados - substituir pela chamada real à API
            const stored = JSON.parse(localStorage.getItem('scans') || '[]');
            
            // Se não há dados, criar alguns exemplos
            //if (stored.length === 0) {
            //    return [
            //        {
            //            id: 1,
            //            url: 'https://www.google.com',
            //            status: 'safe',
            //            details: 'Nenhuma ameaça detectada.',
            //            timestamp: new Date().toISOString(),
            //            threat_sources: []
            //        },
             //       {
             //           id: 2,
            //            url: 'https://malware-example.com',
            //            status: 'dangerous',
            //            details: 'Malware detectado.',
            //            timestamp: new Date(Date.now() - 3600000).toISOString(),
            //            threat_sources: ['URLhaus']
            //        }
            //    ];
            //}
            
            return stored;
        }

        function renderHistory() {
            const historyList = document.getElementById('history-list');
            const countBadge = document.getElementById('count-badge');
            const noDataMessage = document.getElementById('no-data-message');

            countBadge.textContent = `${filteredScans.length} resultado${filteredScans.length !== 1 ? 's' : ''}`;

            if (filteredScans.length === 0) {
                historyList.innerHTML = '';
                noDataMessage.classList.remove('d-none');
                return;
            }

            noDataMessage.classList.add('d-none');
            
            historyList.innerHTML = filteredScans.map(scan => {
                const config = getStatusConfig(scan.status);
                const date = new Date(scan.timestamp).toLocaleString('pt-BR');
                const sourcesText = scan.threat_sources && scan.threat_sources.length > 0 
                    ? `<small class="text-muted">Detectado por: ${scan.threat_sources.join(', ')}</small>` 
                    : '';

                return `
                    <div class="border-bottom history-item p-3">
                        <div class="d-flex align-items-start">
                            <i class="bi ${config.icon} ${config.color} me-3 mt-1"></i>
                            <div class="flex-grow-1 min-w-0">
                                <div class="d-flex align-items-center mb-2">
                                    <span class="badge ${config.badgeClass} me-2">${config.label}</span>
                                    <small class="text-muted">${date}</small>
                                </div>
                                <p class="url-text mb-1">${scan.url}</p>
                                <p class="text-muted mb-1">${scan.details}</p>
                                ${sourcesText}
                            </div>
                            <a href__="${scan.url}" target="_blank" class="btn btn-outline-primary btn-sm ms-2">
                                <i class="bi bi-box-arrow-up-right"></i>
                            </a>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function getStatusConfig(status) {
            const configs = {
                safe: {
                    icon: 'bi-check-circle-fill',
                    color: 'text-success',
                    badgeClass: 'bg-success',
                    label: 'Seguro'
                },
                suspicious: {
                    icon: 'bi-exclamation-triangle-fill',
                    color: 'text-warning',
                    badgeClass: 'bg-warning',
                    label: 'Suspeito'
                },
                dangerous: {
                    icon: 'bi-x-octagon-fill',
                    color: 'text-danger',
                    badgeClass: 'bg-danger',
                    label: 'Perigoso'
                }
            };
            return configs[status] || configs.safe;
        }

        function setupFilters() {
            const searchInput = document.getElementById('searchInput');
            const statusFilter = document.getElementById('statusFilter');
            const clearFilters = document.getElementById('clearFilters');

            searchInput.addEventListener('input', applyFilters);
            statusFilter.addEventListener('change', applyFilters);
            clearFilters.addEventListener('click', () => {
                searchInput.value = '';
                statusFilter.value = '';
                applyFilters();
            });
        }

        function applyFilters() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const statusFilter = document.getElementById('statusFilter').value;

            filteredScans = allScans.filter(scan => {
                const matchesSearch = !searchTerm || scan.url.toLowerCase().includes(searchTerm);
                const matchesStatus = !statusFilter || scan.status === statusFilter;
                return matchesSearch && matchesStatus;
            });

            renderHistory();
        }