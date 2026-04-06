const express = require('express');
const router = express.Router();
const { z } = require('zod');

let users = [
  { id: "1", points: 500 },
  { id: "2", points: 300 }
];

const RedeemSchema = z.object({
  customerId: z.string(),
  points: z.number().int().positive()
});

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        status: "error",
        error: result.error.errors[0].message
      });
    }

    req.body = result.data;
    next();
  };
}

router.post('/redeem', validate(RedeemSchema), (req, res) => {
  const { customerId, points } = req.body;

  const user = users.find(u => u.id === customerId);

  if (!user) {
    return res.status(404).json({ status: "error", error: "User not found" });
  }

  if (user.points < points) {
    return res.status(400).json({ status: "error", error: "Insufficient points" });
  }

  user.points -= points;

  res.status(200).json({
    status: "success",
    data: { remainingPoints: user.points }
  });
});

router.post('/transfer', (req, res) => {
  const { fromCustomerId, toCustomerId, points } = req.body;

  if (!fromCustomerId || !toCustomerId || typeof points !== 'number') {
    return res.status(400).json({ status: "error", error: "Invalid input" });
  }

  const sender = users.find(u => u.id === fromCustomerId);
  const receiver = users.find(u => u.id === toCustomerId);

  if (!sender || !receiver) {
    return res.status(404).json({ status: "error", error: "User not found" });
  }

  if (sender.points < points) {
    return res.status(400).json({ status: "error", error: "Insufficient points" });
  }

  sender.points -= points;
  receiver.points += points;

  res.status(200).json({
    status: "success",
    data: { transferred: points }
  });
});

module.exports = router;