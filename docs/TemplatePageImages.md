# DocSpring.TemplatePageImages

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**template_id** | **String** | The template's ID. | 
**version** | **String** | The published version the images are of, such as `1.2.0`. Null for the draft. | 
**page_count** | **Number** | How many pages the template's generated PDFs have. With a `page_list`, this can differ from the PDF's own `document.page_count`. | 
**pages** | [**[PageImage]**](PageImage.md) | An image of each page, in order: `pages[0]` is page 1, the page a field's `page` 1 is. Their `download_url`s expire, so get them again when you need them. | 


