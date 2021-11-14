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