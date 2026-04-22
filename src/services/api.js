let merchant = {
  name: "Shop A",
  steps: [
    { name: "Business Profile", completed: true },
    { name: "Store Details", completed: true },
    { name: "Payment Setup", completed: true },
    { name: "Add Product", completed: true },
  ],
  activation_status: "inactive",
};

export async function getDashboard() {
  const completed = merchant.steps.filter(s => s.completed).length;
  const progress = Math.floor((completed / merchant.steps.length) * 100);

  return {
    ...merchant,
    progress,
    is_ready: progress === 100,
  };
}

export async function submitTransaction({ amount }) {
  if (!amount) {
    return { success: false, message: "Amount is required" };
  }

  merchant.activation_status = "active";

  return { success: true };
}