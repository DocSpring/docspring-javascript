# DocSpring.JobFile

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**download_url** | **String** | A temporary link to download the file. Get the job again for a new one. | 
**filename** | **String** | The file's name, such as `contract-1.pdf` or `contract-page-3.png`. | 
**content_type** | **String** | The file's media type, such as `application/pdf` or `image/png`. | 
**size** | **Number** | The file's size in bytes. | 
**sha256** | **String** | The SHA-256 hash of the file. | 
**pages** | **[Number]** | The input's pages in this file, such as `[3]` for page 3's image or `[1, 2, 3]` for the first part of a split. Null when the file isn't made from particular pages. | 


