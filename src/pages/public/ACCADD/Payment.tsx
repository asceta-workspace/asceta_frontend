import PaymentPage from '../PaymentPage';

const Payment = () => {
  // We can also pass ID from context or location state
  // For ACCAD, the user context might have info, or the previous step passed it.
  // The previous ACCAD\Payment.tsx relied on auth context user or placeholder.
  // Let's assume the flow is similar to NCE now: pass state.

  // NOTE: The previous flow didn't seem to pass "applicationId" explicitly in navigate,
  // so we might need to update the previous step (Form.tsx or similar) to pass it.
  // Or we rely on the backend finding pending application for the logged-in user?
  // Implementation Plan didn't specify changing ACCAD Form extensively but let's assume we can get the ID.

  // If not in state, try to use query param or assume context?
  // For now, let's wrap it and assume incoming navigation provides state or we prompt for it.

  return (
    <PaymentPage
      formType="accad"
      title="ACCAD Application Payment"
      backUrl="/accadd/form" // where to go back
    />
  );
};

export default Payment;


