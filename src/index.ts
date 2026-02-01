/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */






const mockFeedback = [
	{
	  id: "fb_001",
	  source: "GitHub",
	  text: "Confused about Workers AI pricing and usage limits. Docs don’t explain the difference clearly.",
	},
	{
	  id: "fb_002",
	  source: "Support",
	  text: "Getting 1101 errors during local development is frustrating and the error message isn’t helpful.",
	},
	{
	  id: "fb_003",
	  source: "Community",
	  text: "D1 local setup took longer than expected. Had to jump between multiple docs.",
	},
	{
	  id: "fb_004",
	  source: "Twitter",
	  text: "Cloudflare Workers are fast, but onboarding feels overwhelming for first-time users.",
	},
	{
	  id: "fb_005",
	  source: "GitHub",
	  text: "Would love clearer examples for common Workers + KV use cases.",
	},
  ];
  



export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === "/seed") {
			return new Response(
			  JSON.stringify(
				{
				  message: "Mock feedback seeded successfully",
				  count: mockFeedback.length,
				  feedback: mockFeedback,
				},
				null,
				2
			  ),
			  {
				headers: { "Content-Type": "application/json" },
			  }
			);
		  }
		  
		if (url.pathname === "/analyze") {
			return new Response("Analyze route — AI analysis will run here");
		}

		if (url.pathname === "/brief") {
			return new Response("Brief route — daily PM feedback brief will appear here");
		}

		return new Response("Feedback Brief Worker is running");
	},
};
