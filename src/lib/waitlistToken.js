import { base44 } from "@/api/base44Client";

// The form asks the server for a single-use token before it submits, so a
// scripted request cannot make the app mail an address the form never collected.
export async function requestFormToken() {
  const response = await base44.functions.invoke("submitWaitlistSignup", {
    issue_token: true,
  });
  return response.data?.token || "";
}