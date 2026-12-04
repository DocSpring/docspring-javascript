# DocSpring.JobSourceInput

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **String** | Must be `base64`. | [default to 'base64']
**id** | **String** | The ID of the custom file, submission, combined PDF or job. | 
**filename** | **String** | The file's name. The job names the files it makes after it (contract.pdf makes contract-1.pdf). Default the name of the custom file, job file or URL path. | [optional] 
**file** | **Number** | For a `job` input, which of its files to read (1 is the first). Default 1. | [optional] 
**cache_id** | **String** | For an `upload` input, the `fields.key` from GET /uploads/presign, once you've uploaded the file to its URL. Up to 100 MB. | 
**url** | **String** | For a `url` input, the URL to download the file from. Removed once the job expires. | 
**data** | **String** | For a `base64` input, the file's bytes in base64. Up to 7 MB once decoded: upload bigger files (GET /uploads/presign). A job never returns it. | 


