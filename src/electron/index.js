module.exports = {
    /**
     * Open a new browser window to the SSO URL
     * @param {Object} options - The options for the SSO URL
     * @param {string} options.url - The URL to open
     * @param {string} options.ssoEndUrl - The URL to check against to complete the SSO
     * @returns {Promise<string|null>} - The URL of the SSO token URL after the SSO is complete, or null if the window is closed first
     */
    openSSOUrl: function([options]) {
        const { BrowserWindow } = require('electron');

        let win = new BrowserWindow({
            title: 'SSO Login',
        });
        win.setMenu(null);
        win.loadURL(options.url);
        win.show();
        return new Promise((resolve) => {
            let completed = false;
            win.webContents.on('did-navigate', (event, url) => {
                if(url && url.length > 0 && url.includes(options.ssoEndUrl)) {
                    completed = true;
                    resolve(url);
                    win.close();
                }
            });
            win.on('closed', () => {
                if(!completed) {
                    resolve(null);
                }
            });
        });
    },
}