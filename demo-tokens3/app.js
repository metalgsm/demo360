// Mock Database
const MOCK_DB = {
    creators: [
        { id: 'c1', name: 'Alice Art', handle: '@aliceart', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice', bio: 'Digital artist & illustrator', stats: { items: 3, sales: '15 ETH' } },
        { id: 'c2', name: 'Bob Blocks', handle: '@bobblocks', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob', bio: '3D modeling and crypto enthusiast', stats: { items: 4, sales: '42 ETH' } }
    ],
    collections: [
        { id: 'col1', name: 'Geometric Shapes', creatorId: 'c1', banner: '#', logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Geo', stats: { items: 3, floorPrice: '0.5 ETH', volume: '10 ETH' } },
        { id: 'col2', name: 'Abstract Visions', creatorId: 'c2', banner: '#', logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Abs', stats: { items: 4, floorPrice: '1.2 ETH', volume: '32 ETH' } }
    ],
    nfts: [
        { id: 'nft1', name: 'Blue Circle', collectionId: 'col1', creatorId: 'c1', image: '.imgs/nft1.svg', description: 'A perfect blue circle.', price: 0.5, status: 'listed', attributes: [{ type: 'Color', value: 'Blue' }, { type: 'Shape', value: 'Circle' }] },
        { id: 'nft2', name: 'Red Triangle', collectionId: 'col1', creatorId: 'c1', image: '.imgs/nft2.svg', description: 'A sharp red triangle.', price: 0.8, status: 'listed', attributes: [{ type: 'Color', value: 'Red' }, { type: 'Shape', value: 'Triangle' }] },
        { id: 'nft3', name: 'Teal Square', collectionId: 'col1', creatorId: 'c1', image: '.imgs/nft3.svg', description: 'A calm teal square.', price: 0.6, status: 'not_for_sale', attributes: [{ type: 'Color', value: 'Teal' }, { type: 'Shape', value: 'Square' }] },
        { id: 'nft4', name: 'Golden Dots', collectionId: 'col2', creatorId: 'c2', image: '.imgs/nft4.svg', description: 'Two golden dots on brown.', price: 1.5, status: 'listed', attributes: [{ type: 'Color', value: 'Gold' }, { type: 'Style', value: 'Dots' }] },
        { id: 'nft5', name: 'Purple Wave', collectionId: 'col2', creatorId: 'c2', image: '.imgs/nft5.svg', description: 'A smooth purple wave.', price: 2.0, status: 'listed', attributes: [{ type: 'Color', value: 'Purple' }, { type: 'Style', value: 'Wave' }] },
        { id: 'nft6', name: 'Orange Glow', collectionId: 'col2', creatorId: 'c2', image: '.imgs/nft6.svg', description: 'Warm orange layers.', price: 1.2, status: 'listed', attributes: [{ type: 'Color', value: 'Orange' }, { type: 'Style', value: 'Glow' }] },
        { id: 'nft7', name: 'Pink Crystal', collectionId: 'col2', creatorId: 'c2', image: '.imgs/nft7.svg', description: 'A sharp pink polygon.', price: 3.5, status: 'listed', attributes: [{ type: 'Color', value: 'Pink' }, { type: 'Style', value: 'Crystal' }] }
    ]
};

// Application State
const STATE = {
    wallet: {
        connected: false,
        address: null,
        balance: 0
    },
    currentPurchaseNftId: null
};

// Utils
const formatAddress = (addr) => addr ? `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}` : '';
const getCreator = (id) => MOCK_DB.creators.find(c => c.id === id);
const getCollection = (id) => MOCK_DB.collections.find(c => c.id === id);
const getNft = (id) => MOCK_DB.nfts.find(n => n.id === id);

// UI Components
const showToast = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

const renderNftCard = (nft) => {
    const creator = getCreator(nft.creatorId);
    return `
        <a href="#/nft/${nft.id}" class="card">
            <div class="card-img-wrap">
                <img src="${nft.image}" alt="${nft.name}" class="card-img">
            </div>
            <div class="card-body">
                <div class="card-title">${nft.name}</div>
                <div class="card-subtitle">${creator ? creator.name : 'Unknown'}</div>
                <div class="card-footer">
                    <span class="price">${nft.price ? nft.price + ' ETH' : 'N/A'}</span>
                    ${nft.status === 'listed' ? '<span style="color: var(--success); font-size: 0.85rem;">À venda</span>' : '<span style="color: var(--text-muted); font-size: 0.85rem;">Indisponível</span>'}
                </div>
            </div>
        </a>
    `;
};

// Wallet Logic
const updateWalletUI = () => {
    const btnConnect = document.getElementById('btn-connect-wallet');
    const userInfo = document.getElementById('user-info');
    const addressSpan = document.getElementById('wallet-address');
    const balanceSpan = document.getElementById('wallet-balance');

    if (STATE.wallet.connected) {
        btnConnect.classList.add('hidden');
        userInfo.classList.remove('hidden');
        addressSpan.textContent = formatAddress(STATE.wallet.address);
        balanceSpan.textContent = `${STATE.wallet.balance} ETH`;
    } else {
        btnConnect.classList.remove('hidden');
        userInfo.classList.add('hidden');
    }
};

document.getElementById('btn-connect-wallet').addEventListener('click', () => {
    document.getElementById('wallet-modal').classList.remove('hidden');
});

document.getElementById('btn-close-wallet-modal').addEventListener('click', () => {
    document.getElementById('wallet-modal').classList.add('hidden');
});

document.querySelectorAll('.wallet-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const walletName = e.target.getAttribute('data-wallet');
        // Mock connection
        STATE.wallet = {
            connected: true,
            address: '0x1234567890abcdef1234567890abcdef12345678',
            balance: 5.0
        };
        updateWalletUI();
        document.getElementById('wallet-modal').classList.add('hidden');
        showToast(`Carteira ${walletName} conectada!`);
    });
});

// Purchase Logic
document.getElementById('btn-close-purchase-modal').addEventListener('click', () => {
    document.getElementById('purchase-modal').classList.add('hidden');
});

document.getElementById('btn-cancel-purchase').addEventListener('click', () => {
    document.getElementById('purchase-modal').classList.add('hidden');
});

document.getElementById('btn-confirm-purchase').addEventListener('click', () => {
    if (!STATE.wallet.connected) {
        showToast('Conecte sua carteira primeiro.', 'error');
        return;
    }
    
    const nft = getNft(STATE.currentPurchaseNftId);
    if (!nft) return;

    if (STATE.wallet.balance < nft.price) {
        showToast('Saldo insuficiente.', 'error');
        return;
    }

    // Process purchase
    STATE.wallet.balance -= nft.price;
    nft.status = 'not_for_sale';
    nft.owner = STATE.wallet.address;
    
    updateWalletUI();
    document.getElementById('purchase-modal').classList.add('hidden');
    showToast(`Compra de ${nft.name} realizada com sucesso!`);
    
    // Refresh current view if we are on the NFT page
    if (location.hash === `#/nft/${nft.id}`) {
        renderView();
    }
});

const openPurchaseModal = (nftId) => {
    const nft = getNft(nftId);
    if (!nft) return;

    if (!STATE.wallet.connected) {
        document.getElementById('wallet-modal').classList.remove('hidden');
        return;
    }

    STATE.currentPurchaseNftId = nft.id;
    const detailsContainer = document.getElementById('purchase-details');
    detailsContainer.innerHTML = `
        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
            <img src="${nft.image}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">
            <div>
                <div style="font-weight: bold;">${nft.name}</div>
                <div>${nft.price} ETH</div>
            </div>
        </div>
        <p>Seu saldo atual: <strong>${STATE.wallet.balance} ETH</strong></p>
        <p>Saldo após compra: <strong>${(STATE.wallet.balance - nft.price).toFixed(2)} ETH</strong></p>
    `;
    document.getElementById('purchase-modal').classList.remove('hidden');
};

window.openPurchaseModal = openPurchaseModal; // Expose globally for inline onclick

// Views
const views = {
    home: () => `
        <div class="section-header">
            <h2>Destaques</h2>
            <a href="#/explore" class="btn btn-outline">Ver todos</a>
        </div>
        <div class="grid grid-cols-2 grid-cols-3 grid-cols-4">
            ${MOCK_DB.nfts.slice(0, 4).map(renderNftCard).join('')}
        </div>
    `,
    explore: () => {
        // Simple explore without reactive filters for MVP simplicity, just listing
        return `
            <div class="section-header">
                <h2>Explorar NFTs</h2>
            </div>
            <div class="filters-bar">
                <input type="text" class="form-control" placeholder="Buscar..." disabled title="Mock search">
                <select class="form-control" disabled title="Mock filter">
                    <option>Status: Todos</option>
                </select>
            </div>
            <div class="grid grid-cols-2 grid-cols-3 grid-cols-4">
                ${MOCK_DB.nfts.map(renderNftCard).join('')}
            </div>
        `;
    },
    collections: () => `
        <div class="section-header">
            <h2>Coleções</h2>
        </div>
        <div class="grid grid-cols-2 grid-cols-3">
            ${MOCK_DB.collections.map(c => `
                <a href="#/collection/${c.id}" class="card">
                    <div style="padding: 2rem; background: var(--secondary); text-align: center;">
                        <img src="${c.logo}" width="64" height="64" style="border-radius: 50%;">
                        <h3 style="margin-top: 1rem;">${c.name}</h3>
                        <p class="card-subtitle">Volume: ${c.stats.volume}</p>
                    </div>
                </a>
            `).join('')}
        </div>
    `,
    collection: (id) => {
        const col = getCollection(id);
        if (!col) return 'Coleção não encontrada.';
        const nfts = MOCK_DB.nfts.filter(n => n.collectionId === id);
        return `
            <div style="margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem;">
                <img src="${col.logo}" width="80" height="80" style="border-radius: 50%;">
                <div>
                    <h2>${col.name}</h2>
                    <p class="card-subtitle">Floor: ${col.stats.floorPrice} | Volume: ${col.stats.volume}</p>
                </div>
            </div>
            <h3>Itens</h3>
            <div class="grid grid-cols-2 grid-cols-3 grid-cols-4" style="margin-top: 1rem;">
                ${nfts.map(renderNftCard).join('')}
            </div>
        `;
    },
    creators: () => `
        <div class="section-header">
            <h2>Criadores</h2>
        </div>
        <div class="grid grid-cols-2 grid-cols-3">
            ${MOCK_DB.creators.map(c => `
                <a href="#/creator/${c.id}" class="card">
                    <div style="padding: 2rem; background: var(--surface); text-align: center;">
                        <img src="${c.avatar}" width="64" height="64" style="border-radius: 50%;">
                        <h3 style="margin-top: 1rem;">${c.name}</h3>
                        <p class="card-subtitle">${c.handle}</p>
                        <p style="font-size: 0.9rem;">Vendas: ${c.stats.sales}</p>
                    </div>
                </a>
            `).join('')}
        </div>
    `,
    creator: (id) => {
        const creator = getCreator(id);
        if (!creator) return 'Criador não encontrado.';
        const nfts = MOCK_DB.nfts.filter(n => n.creatorId === id);
        return `
            <div style="margin-bottom: 2rem; text-align: center;">
                <img src="${creator.avatar}" width="100" height="100" style="border-radius: 50%;">
                <h2>${creator.name}</h2>
                <p class="card-subtitle">${creator.handle}</p>
                <p>${creator.bio}</p>
            </div>
            <h3>Obras Criadas</h3>
            <div class="grid grid-cols-2 grid-cols-3 grid-cols-4" style="margin-top: 1rem;">
                ${nfts.map(renderNftCard).join('')}
            </div>
        `;
    },
    nft: (id) => {
        const nft = getNft(id);
        if (!nft) return 'NFT não encontrado.';
        const creator = getCreator(nft.creatorId);
        const collection = getCollection(nft.collectionId);
        
        return `
            <div class="nft-detail-grid">
                <div>
                    <img src="${nft.image}" alt="${nft.name}" class="nft-detail-img">
                </div>
                <div>
                    <div class="nft-info-box">
                        <a href="#/collection/${collection.id}" style="font-size: 0.9rem; font-weight: 600;">${collection.name}</a>
                        <h1 style="font-size: 2rem; margin: 0.5rem 0;">${nft.name}</h1>
                        <p style="margin-bottom: 1rem;">Criado por <a href="#/creator/${creator.id}">${creator.name}</a></p>
                        
                        <div style="margin-bottom: 1.5rem; padding: 1rem; background: var(--secondary); border-radius: var(--border-radius);">
                            <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">Preço atual</div>
                            <div style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">${nft.price ? nft.price + ' ETH' : 'N/A'}</div>
                            ${nft.status === 'listed' 
                                ? `<button class="btn btn-primary btn-block" onclick="openPurchaseModal('${nft.id}')">Comprar Agora</button>`
                                : `<button class="btn btn-secondary btn-block" disabled>Não listado</button>`
                            }
                        </div>
                        
                        <h3>Descrição</h3>
                        <p style="color: var(--text-muted); font-size: 0.95rem; margin-top: 0.5rem;">${nft.description}</p>
                        
                        <h3 style="margin-top: 1.5rem;">Atributos</h3>
                        <div class="attributes-grid">
                            ${nft.attributes.map(attr => `
                                <div class="attribute-card">
                                    <div class="attr-type">${attr.type}</div>
                                    <div class="attr-value">${attr.value}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};

// Router
const router = () => {
    const root = document.getElementById('app-root');
    const hash = window.location.hash || '#/';
    
    let render = '';
    
    if (hash === '#/') render = views.home();
    else if (hash === '#/explore') render = views.explore();
    else if (hash === '#/collections') render = views.collections();
    else if (hash.startsWith('#/collection/')) {
        const id = hash.split('/')[2];
        render = views.collection(id);
    }
    else if (hash === '#/creators') render = views.creators();
    else if (hash.startsWith('#/creator/')) {
        const id = hash.split('/')[2];
        render = views.creator(id);
    }
    else if (hash.startsWith('#/nft/')) {
        const id = hash.split('/')[2];
        render = views.nft(id);
    }
    else {
        render = `<h2>404 - Página não encontrada</h2>`;
    }
    
    root.innerHTML = render;
    window.scrollTo(0, 0);
};

// Helper for inline calls to trigger re-render if needed
const renderView = router;

// Init
window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    updateWalletUI();
    router();
});
