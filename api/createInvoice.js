export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { orderId, grossAmount, customerName } = req.body;

    const response = await fetch("https://api.xendit.co/v2/invoices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " +
          Buffer.from(process.env.XENDIT_SECRET_KEY + ":").toString("base64"),
      },
      body: JSON.stringify({
        external_id: orderId,
        amount: grossAmount,
        payer_email: `${customerName}@example.com`,
        description: `Pesanan dari ${customerName}`,
      }),
    });

    const data = await response.json();
    return res
      .status(200)
      .json({ success: true, invoice_url: data.invoice_url });
  } catch (error) {
    console.error("Xendit Error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
}
