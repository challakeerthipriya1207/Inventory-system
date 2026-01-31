const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

exports.generateInvoice = (orderId, items, total) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50 });

            // Create 'invoices' folder if it doesn't exist
            const invoiceDir = path.join(__dirname, '..', 'invoices');
            if (!fs.existsSync(invoiceDir)) {
                fs.mkdirSync(invoiceDir);
            }

            // Save file as "invoice-1.pdf"
            const filename = `invoice-${orderId}.pdf`;
            const filepath = path.join(invoiceDir, filename);
            const stream = fs.createWriteStream(filepath);

            doc.pipe(stream);

            // --- HEADER ---
            doc.fontSize(20).text('INVOICE', { align: 'center' });
            doc.moveDown();
            doc.fontSize(12).text(`Order ID: ${orderId}`);
            doc.text(`Date: ${new Date().toLocaleDateString()}`);
            doc.moveDown();

            // --- TABLE HEADERS ---
            doc.font('Helvetica-Bold');
            doc.text('Item', 50, 200);
            doc.text('Qty', 300, 200);
            doc.text('Price', 370, 200);
            doc.text('Line Total', 450, 200);
            doc.moveDown();
            doc.font('Helvetica');

            // --- ITEMS LOOP ---
            let y = 230;
            items.forEach(item => {
                doc.text(`Product ID: ${item.product_id}`, 50, y);
                doc.text(item.quantity.toString(), 300, y);
                doc.text(`$${item.price}`, 370, y);
                doc.text(`$${item.price * item.quantity}`, 450, y);
                y += 30;
            });

            // --- TOTAL ---
            doc.moveDown();
            doc.font('Helvetica-Bold').fontSize(16)
               .text(`Total: $${total}`, { align: 'right' });

            doc.end();

            stream.on('finish', () => {
                console.log(`✅ PDF Generated: ${filename}`);
                resolve(filepath);
            });

        } catch (error) {
            console.error("❌ PDF Generation Failed:", error);
            reject(error);
        }
    });
};