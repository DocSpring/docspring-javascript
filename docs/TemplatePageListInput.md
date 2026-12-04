# DocSpring.TemplatePageListInput

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**source_pages** | **Number** | The number of pages in the template's PDF (`document.page_count`). A list made for a PDF with another page count is refused. | 
**pages** | **[Number]** | The pages generated PDFs have, in order, each listed at most once: `1` to `source_pages` are the PDF's pages, and the numbers after them are the `blank_pages`, in that list's order. A page left out is deleted. | 
**blank_pages** | [**[TemplateBlankPageInput]**](TemplateBlankPageInput.md) | The blank pages added to the template, each numbered in `pages` after the PDF's pages. Blank pages left out of `pages` are deleted, and keep their fields. | 


