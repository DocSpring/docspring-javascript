# DocSpring.Job

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **String** | The job's ID. | 
**operation** | [**JobOperation**](JobOperation.md) | The tool the job runs, from the endpoint that created it (`split_pdf` for POST /jobs/split_pdf). | 
**state** | [**JobState**](JobState.md) | `pending` until the job has run, then `processed`, or `error` when it couldn't run (`error_message` says why). | 
**inputs** | [**[JobSource]**](JobSource.md) | The files the job reads, in order. Empty for an html_to_pdf or markdown_to_pdf job whose request sent the document itself. | 
**options** | [**JobOptions**](JobOptions.md) | The tool's options, as they were sent. Passwords are never shown, and options left out aren't either. | 
**files** | [**[JobFile]**](JobFile.md) | The files the job made, in order. Empty until it has run, and once it has expired. | 
**credits** | **Number** | The credits the job used: one unit of the tool's price for up to 10 pages, more for longer or larger files. Null until it has run. | 
**metadata** | **{String: Object}** | Your own data about the job, such as an ID from your app. Up to 50 keys. | 
**error_message** | **String** | Why the job couldn't run, when `state` is `error`. | 
**expired** | **Boolean** | An expired job's files, metadata and input URLs have been deleted. | 
**expires_at** | **Date** | When the job's files are deleted. Null until it finishes. | 
**processed_at** | **Date** | When the job ran. Null until then. | 
**created_at** | **Date** | When the job was created. | 
**updated_at** | **Date** | When the job was last updated. | 


