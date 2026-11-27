const QRCode = require('qrcode');
const Url = require('../model/url');
const { nanoid } = require('nanoid');

const shortenUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                message: 'Please provide a URL'
            });
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(originalUrl);
        } catch {
            return res.status(400).json({
                message: 'Please provide a valid URL'
            });
        }

        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                message: 'Only HTTP and HTTPS URLs are allowed'
            });
        }

        const shortCode = nanoid(7);

        const newUrl = await Url.create({
            originalUrl: parsedUrl.href,
            shortCode
        });

        const shortUrl = `http://172.18.81.60:3000/scan/${shortCode}`;
        
        return res.status(201).json({
            originalUrl: newUrl.originalUrl,
            shortCode: newUrl.shortCode,
            shortUrl
        });

    } catch (error) {
        console.error('Shorten URL error:', error.message);

        return res.status(500).json({
            message: 'Server error while shortening URL'
        });
    }
};

const redirectUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const urlData = await Url.findOne({ shortCode });

        if (!urlData) {
            return res.status(404).send('Short URL not found');
        }

        urlData.clicks += 1;
        await urlData.save();

        return res.redirect(urlData.originalUrl);

    } catch (error) {
        console.error('Redirect error:', error.message);
        return res.status(500).send('Server error');
    }
};

const generateQR = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const urlData = await Url.findOne({ shortCode });

        if (!urlData) {
            return res.status(404).json({
                message: 'Short URL not found'
            });
        }

        const shortUrl =
            `${req.protocol}://${req.get('host')}/scan/${shortCode}`;

        const qrCode = await QRCode.toDataURL(shortUrl);

        res.status(200).json({
            shortUrl,
            qrCode
        });

    } catch (error) {
        console.error('QR Code error:', error.message);

        res.status(500).json({
            message: 'QR code generate nahi hua'
        });
    }
};
module.exports = { shortenUrl, redirectUrl, generateQR };
