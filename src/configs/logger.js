class Logger {
    logProductVerification(productName) {
        console.log(`[LOGGER] Verifying product: ${productName}`);
    }
}

module.exports = new Logger();