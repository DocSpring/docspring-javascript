# DocSpring.RotatePagesRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**input** | [**JobSourceInput**](JobSourceInput.md) | The file the job reads. The job shows it as `inputs[0]`. | 
**metadata** | **{String: Object}** | Your own data about the job, such as an ID from your app. Up to 50 keys. | [optional] 
**expires_in** | **Number** | Seconds after the job finishes until its files are deleted, up to 10 years (315360000), sooner or later than the account's expiry setting. Defaults to the account's expiry setting for the PDF tools, which keeps them until you delete the job when it's off. A job that fails is kept for at least 48 hours. | [optional] 
**angle** | **Number** | Degrees to rotate each page clockwise (-90 is anticlockwise), added to its current rotation. | 
**pages** | **String** | The pages to use, such as `1-3,5,8-z` (`z` is the last page). Default every page. | [optional] 


