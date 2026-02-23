export function createKPICard(kpi) {
    const colorClass = `text-${kpi.type}`;
    const bgClass = `badge-${kpi.type}`;
    
    return `
        <div class="card bg-white p-md radius-md shadow-sm hover-card flex align-center gap-md">
            <div class="${bgClass} flex-center radius-full" style="width: 48px; height: 48px; font-size: 1.5rem;">
                <i class="ph ${kpi.icon}"></i>
            </div>
            <div>
                <p class="text-sm text-gray font-medium">${kpi.title}</p>
                <h4 class="text-xl font-bold text-dark">${kpi.value}</h4>
            </div>
        </div>
    `;
}

export function createProgramRow(prog) {
    let badgeClass = '';
    if (prog.status === 'Recebido') badgeClass = 'badge-success';
    else if (prog.status === 'Disponível') badgeClass = 'badge-info';
    else badgeClass = 'badge-warning';

    return `
        <tr>
            <td class="p-md font-medium text-dark">${prog.nome}</td>
            <td class="p-md text-gray">${prog.ministerio}</td>
            <td class="p-md font-medium">${prog.valor}</td>
            <td class="p-md"><span class="badge ${badgeClass}">${prog.status}</span></td>
            <td class="p-md text-right">
                <button class="btn btn-outline btn-sm">Detalhes</button>
            </td>
        </tr>
    `;
}

export function createPendenciaRow(pend) {
    let badgeClass = pend.risco === 'Alto' ? 'badge-danger' : (pend.risco === 'Médio' ? 'badge-warning' : 'badge-info');
    
    return `
        <div class="bg-white p-md radius-md shadow-sm border-l" style="border-left: 4px solid var(--color-${pend.risco === 'Alto' ? 'danger' : (pend.risco === 'Médio' ? 'warning' : 'info')});">
            <div class="flex-between mb-xs">
                <h4 class="font-semibold text-dark">${pend.tipo}</h4>
                <span class="badge ${badgeClass}">Risco ${pend.risco}</span>
            </div>
            <p class="text-sm text-gray mb-sm"><strong>Órgão:</strong> ${pend.orgao} &bull; ${pend.desc}</p>
            <button class="btn btn-outline btn-sm"><i class="ph ph-shield-check"></i> Ver Recomendação Técnica</button>
        </div>
    `;
}

export function createAlertCard(alerta) {
    let icon = alerta.tipo === 'info' ? 'ph-info' : (alerta.tipo === 'warning' ? 'ph-clock' : 'ph-warning-octagon');
    let colorClass = `text-${alerta.tipo}`;
    
    return `
        <div class="bg-white p-md radius-md shadow-sm hover-card">
            <div class="flex align-center gap-sm mb-sm ${colorClass}">
                <i class="ph ${icon} text-lg"></i>
                <span class="text-sm font-semibold">${alerta.data}</span>
            </div>
            <h4 class="font-semibold text-dark mb-xs">${alerta.titulo}</h4>
            <p class="text-sm text-gray">${alerta.desc}</p>
        </div>
    `;
}