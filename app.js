const connectBtn = document.getElementById('connect-btn');
let currentAccount = null;

async function checkWallet() {
    if (typeof window.ethereum !== 'undefined') {
        console.log('MetaMask is installed!');
    } else {
        alert('Please install MetaMask!');
    }
}
connectBtn.addEventListener('click', async () => {
    try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        currentAccount = accounts[0];
        connectBtn.textContent = currentAccount.substring(0, 6) + '...' + currentAccount.substring(38);
        loadNFTs();
    } catch (err) {
        console.error(err);
    }
});
const MOCK_NFTS = [
    { name: 'CryptoPunk #419', collection: 'Punks', img: 'https://via.placeholder.com/200' },
    { name: 'Bored Ape #12', collection: 'BAYC', img: 'https://via.placeholder.com/200' },
    { name: 'Cool Cat #92', collection: 'Cats', img: 'https://via.placeholder.com/200' }
];

function loadNFTs() {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';
    MOCK_NFTS.forEach(nft => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${nft.img}" style="width: 100%; border-radius: 12px;">
            <h4>${nft.name}</h4>
            <p>${nft.collection}</p>
        `;
        gallery.appendChild(card);
    });
    document.getElementById('total-count').textContent = `${MOCK_NFTS.length} NFTs Loaded`;
}