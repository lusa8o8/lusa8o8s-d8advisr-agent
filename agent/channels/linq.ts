import { getToken } from "@vercel/connect";
import { vercelOidc } from "eve/channels/auth";
import { linqChannel } from "eve/channels/linq";

export default linqChannel({
  credentials: {
    apiKey: () => getToken("linq/lusa8o8s-d8advisr-agent-linq", { subject: { type: "app" } }),
    webhookVerifier: vercelOidc(),
  },
});
