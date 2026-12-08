# DocSpring.SlackNotification

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **String** | The Slack notification's ID. | 
**template_id** | **String** | The ID of the template it belongs to. Null for an account Slack notification, which posts for many templates. | 
**template_ids** | **[String]** | For an account Slack notification: the IDs of the templates it posts for. With `folder_ids`, it posts for a template that either list includes. Both empty posts for every template. Always empty for a template's own Slack notification. | 
**folder_ids** | **[String]** | For an account Slack notification: the IDs of folders whose templates it posts for, including the templates in the folders inside them. Always empty for a template's own Slack notification. | 
**name** | **String** | A name for the Slack notification, shown in the dashboard. Null shows its channel instead. | 
**enabled** | **Boolean** | Whether it posts messages. DocSpring turns a Slack notification off after 3 days of failed messages, or straight away when Slack says its webhook no longer works, such as when the channel was archived or the webhook removed. | 
**channel** | **String** | The Slack channel and workspace it posts to, such as "#errors in Acme", for a Slack notification that was connected with Add to Slack in the dashboard. Null for one that was given a webhook URL. | 
**events** | [**[SlackNotificationEvent]**](SlackNotificationEvent.md) | The events it posts a message for. Each one is posted when a webhook for the same event would be sent. A new Slack notification posts for `submission.processed` only. | 
**messages** | **{String: String}** | Your own message for any of the events, by event name, such as `{"submission.failed": "{{ template.name }} failed: {{ submission.error }}"}`. An event without one posts its default message. Each message is a Liquid template with the variables `account.name`, `template.name`, `template.id`, `template.url`, `submission.id`, `submission.url`, `submission.document` ("PDF" or "Word document"), `submission.error` (why a submission failed), `event.name`, the submission's values as `data.&lt;field name&gt;` (`data["field name"]` for a name with spaces) and its metadata as `metadata.&lt;key&gt;`. A signature request's events also have `signer.name`, `signer.email` and `signer.description`, such as "Ada Lovelace (ada@example.com)". The text is Slack's mrkdwn, so it can use `*bold*` and `&lt;url|text&gt;` links. Every value a variable prints is escaped, so it shows as text and never as a mention or a link. Sending `messages` replaces all of them. | 
**include_links** | **Boolean** | Whether each message has links under it to the submission in the dashboard, and to its files once they're generated. True for a new Slack notification. | 
**submission_type** | [**SlackNotificationSubmissionType**](SlackNotificationSubmissionType.md) | Which submissions post messages: `live`, `test` or `all`. A new Slack notification posts for `live` submissions. | 
**failure_notifications_enabled** | **Boolean** | Whether the account's owner gets an email when the Slack notification's messages keep failing. | 
**consecutive_failures** | **Number** | How many messages in a row have failed. | 
**failing_since** | **Date** | When the current run of failures started. Null when the last message was posted. | 
**last_failure_at** | **Date** | When a message last failed. | 
**last_failure_message** | **String** | Why the last failed message failed. | 
**disabled_at** | **Date** | When the Slack notification was turned off. Null while it is on. | 
**disabled_reason** | **String** | Why DocSpring turned the Slack notification off, such as after 3 days of failed messages or a webhook that Slack says no longer works. | 
**customization** | [**SlackNotificationCustomization**](SlackNotificationCustomization.md) | In a template's list of Slack notifications, its changes to an account Slack notification, or null when it changes nothing. The Slack notification's settings are then the ones it posts with for that template. Null everywhere else. | 
**created_at** | **Date** | When the Slack notification was created. | 
**updated_at** | **Date** | When the Slack notification was last changed. | 


