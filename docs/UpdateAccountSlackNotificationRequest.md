# DocSpring.UpdateAccountSlackNotificationRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**template_ids** | **[String]** | For an account Slack notification: the IDs of the templates it posts for. With `folder_ids`, it posts for a template that either list includes. Both empty posts for every template. Always empty for a template's own Slack notification. | [optional] 
**folder_ids** | **[String]** | For an account Slack notification: the IDs of folders whose templates it posts for, including the templates in the folders inside them. Always empty for a template's own Slack notification. | [optional] 
**name** | **String** | A name for the Slack notification, shown in the dashboard. Null shows its channel instead. | [optional] 
**enabled** | **Boolean** | Whether it posts messages. DocSpring turns a Slack notification off after 3 days of failed messages, or straight away when Slack says its webhook no longer works, such as when the channel was archived or the webhook removed. | [optional] 
**webhook_url** | **String** | The webhook URL that messages are posted to: a Slack incoming webhook URL, or any public http or https URL that takes Slack's messages, such as a Mattermost incoming webhook or a Discord webhook URL that ends in `/slack`. Anyone who has the URL can post to the channel, so it's never returned. Sending another URL makes the notification post there instead, and `channel` becomes null. | [optional] 
**events** | [**[SlackNotificationEvent]**](SlackNotificationEvent.md) | The events it posts a message for. Each one is posted when a webhook for the same event would be sent. A new Slack notification posts for `submission.processed` only. | [optional] 
**messages** | **{String: String}** | Your own message for any of the events, by event name, such as `{"submission.failed": "{{ template.name }} failed: {{ submission.error }}"}`. An event without one posts its default message. Each message is a Liquid template with the variables `account.name`, `template.name`, `template.id`, `template.url`, `submission.id`, `submission.url`, `submission.document` ("PDF" or "Word document"), `submission.error` (why a submission failed), `event.name`, the submission's values as `data.&lt;field name&gt;` (`data["field name"]` for a name with spaces) and its metadata as `metadata.&lt;key&gt;`. A signature request's events also have `signer.name`, `signer.email` and `signer.description`, such as "Ada Lovelace (ada@example.com)". The text is Slack's mrkdwn, so it can use `*bold*` and `&lt;url|text&gt;` links. Every value a variable prints is escaped, so it shows as text and never as a mention or a link. Sending `messages` replaces all of them. | [optional] 
**include_links** | **Boolean** | Whether each message has links under it to the submission in the dashboard, and to its files once they're generated. True for a new Slack notification. | [optional] 
**submission_type** | [**SlackNotificationSubmissionType**](SlackNotificationSubmissionType.md) | Which submissions post messages: `live`, `test` or `all`. A new Slack notification posts for `live` submissions. | [optional] 
**failure_notifications_enabled** | **Boolean** | Whether the account's owner gets an email when the Slack notification's messages keep failing. | [optional] 


