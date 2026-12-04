# DocSpring.EncryptPdfRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**input** | [**JobSourceInput**](JobSourceInput.md) | The file the job reads. The job shows it as `inputs[0]`. | 
**metadata** | **{String: Object}** | Your own data about the job, such as an ID from your app. Up to 50 keys. | [optional] 
**expires_in** | **Number** | Seconds after the job finishes until its files are deleted, up to 10 years (315360000), sooner or later than the account's expiry setting. Defaults to the account's expiry setting for the PDF tools, which keeps them until you delete the job when it's off. A job that fails is kept for at least 48 hours. | [optional] 
**user_password** | **String** | The password the PDF needs to open. Without it, the PDF opens without one and the permissions still apply. | [optional] 
**owner_password** | **String** | The password that lifts the permissions. Without it, a random one that nobody knows. | [optional] 
**permissions** | [**PdfPermissionsInput**](PdfPermissionsInput.md) | What someone who opens the PDF can do. Everything is allowed by default. | [optional] 


