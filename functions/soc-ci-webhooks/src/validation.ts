const WebhookEventSchema = z.discriminatedUnion('type', [
   z.object({
       type: z.any(),
       data: PullRequestEventsSchema
   })
]);