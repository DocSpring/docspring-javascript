# DocSpring.ImagesToPdfRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**inputs** | [**[JobSourceInput]**](JobSourceInput.md) | The files the job reads, in order. Empty for an html_to_pdf or markdown_to_pdf job whose request sent the document itself. | 
**metadata** | **{String: Object}** | Your own data about the job, such as an ID from your app. Up to 50 keys. | [optional] 
**expires_in** | **Number** | Seconds after the job finishes until its files are deleted, up to 10 years (315360000), sooner or later than the account's expiry setting. Defaults to the account's expiry setting for the PDF tools, which keeps them until you delete the job when it's off. A job that fails is kept for at least 48 hours. | [optional] 
**page_size** | [**PageSize**](PageSize.md) | Each page's size: `fit` (the default) makes each page the size of its image. A paper size centers each image on a page of that size, landscape for an image wider than it is tall, and shrinks an image only when it's larger than the page. | [optional] 


