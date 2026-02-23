import { kpis, programas, pendencias, alertas, chartData } from './mockData.js';
import { createKPICard, createProgramRow, createPendenciaRow, createAlertCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderDashboard();
    initCharts();
});

// --- Navegação entre as Abas (SPA) ---
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabPanes = document.querySelectorAll('.tab-pane');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            // Remove active de todos
            navItems.forEach(nav => nav.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.add('hidden'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Adiciona no clicado
            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            
            targetPane.classList.remove('hidden');
            targetPane.classList.add('active');
        });
    });
}

// --- Renderização de Dados Mockados ---
function renderDashboard() {
    // Render KPIs
    const kpiContainer = document.getElementById('kpi-container');
    if (kpiContainer) kpiContainer.innerHTML = kpis.map(createKPICard).join('');

    // Render Programas
    const progTbody = document.getElementById('programas-tbody');
    const filterStatus = document.getElementById('filter-status');
    
    const renderProgs = (filter = 'all') => {
        const filtered = filter === 'all' ? programas : programas.filter(p => p.status === filter);
        progTbody.innerHTML = filtered.map(createProgramRow).join('');
    };
    
    if (progTbody) {
        renderProgs();
        filterStatus.addEventListener('change', (e) => renderProgs(e.target.value));
    }

    // Render Pendencias
    const pendContainer = document.getElementById('pendencias-container');
    if (pendContainer) pendContainer.innerHTML = pendencias.map(createPendenciaRow).join('');

    // Render Alertas
    const alertContainer = document.getElementById('alertas-container');
    if (alertContainer) alertContainer.innerHTML = alertas.map(createAlertCard).join('');
}

// --- Gráficos (Chart.js) ---
function initCharts() {
    // Setup comum
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#64748b';

    // Gráfico de Barras
    const ctxBar = document.getElementById('barChart');
    if(ctxBar) {
        new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: chartData.bar.labels,
                datasets: [{
                    label: 'Repasses (Milhões R$)',
                    data: chartData.bar.data,
                    backgroundColor: '#3b82f6',
                    borderRadius: 4
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } } }
        });
    }

    // Gráfico de Pizza
    const ctxPie = document.getElementById('pieChart');
    if(ctxPie) {
        new Chart(ctxPie, {
            type: 'doughnut',
            data: {
                labels: chartData.pie.labels,
                datasets: [{
                    data: chartData.pie.data,
                    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'],
                    borderWidth: 0
                }]
            },
            options: { responsive: true, cutout: '70%' }
        });
    }

    // Gráfico de Linha
    const ctxLine = document.getElementById('lineChart');
    if(ctxLine) {
        new Chart(ctxLine, {
            type: 'line',
            data: {
                labels: chartData.line.labels,
                datasets: [{
                    label: 'Previsão (Milhões R$)',
                    data: chartData.line.data,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } } }
        });
    }

    // Gráfico de Benchmarking
    const ctxBench = document.getElementById('benchmarkingChart');
    if(ctxBench) {
        new Chart(ctxBench, {
            type: 'bar',
            data: {
                labels: chartData.benchmarking.labels,
                datasets: [{
                    label: 'Captação Per Capita (R$)',
                    data: chartData.benchmarking.data,
                    backgroundColor: [
                        '#3b82f6', // Seu municipio (destaque)
                        '#94a3b8', '#94a3b8', 
                        '#10b981'  // Media
                    ],
                    borderRadius: 4
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } } }
        });
    }
}