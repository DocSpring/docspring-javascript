# DocSpring.JobFileJobSource

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **String** | Must be `job`. | [default to 'job']
**id** | **String** | The ID of the custom file, submission, combined PDF or job. | 
**file** | **Number** | For a `job` input, which of its files to read (1 is the first). Default 1. | [optional] 
**filename** | **String** | The file's name. The job names the files it makes after it (contract.pdf makes contract-1.pdf). Default the name of the custom file, job file or URL path. | [optional] 


