const Payment = require("../../../models/Payment");
const Invoice = require("../../../models/Invoice");

exports.addPayment = async (req, res) =>
{

 try
 {

  const
  {
   invoiceId,
   amount,
   method
  } = req.body;



  const invoice =
   await Invoice.findById(invoiceId);



  if (!invoice)
   return res.status(404).json({
    message: "Invoice not found"
   });



  const payment =
   await Payment.create({

    invoiceId,

    studentId: invoice.studentId,

    amount,

    method

   });



  // Update invoice


  invoice.totalPaid += amount;

  invoice.remaining =
   invoice.total - invoice.totalPaid;



  if (invoice.remaining <= 0)
   invoice.status = "PAID";

  else
   invoice.status = "PARTIAL";



  await invoice.save();


  res.json(payment);


 }
 catch (err)
 {
  res.status(500).json({
   message: err.message
  });
 }

};
