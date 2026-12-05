/**
 * A call that failed: the API answered with an error status, or the request didn't complete (a network error, or the
 * client's timeout).
 * @module ApiError
 */

/**
 * The message for an error response: the API's error code and message, such as
 * "504 polling_timeout: Timed out waiting for the submission to be processed. ...".
 */
function responseMessage(response, httpError) {
    var body = response.body;
    var error = body && typeof body === 'object' ? body.error : null;
    if (error && typeof error === 'object' && error.message) {
        return response.status + ' ' + (error.code ? error.code + ': ' : '') + error.message;
    }
    if (typeof error === 'string' && error) return response.status + ' ' + error;
    // An error page that isn't the API's JSON (a gateway's HTML page). Node responses have no statusText, but the
    // HTTP library's message names the status ("Bad Gateway"). A browser's is the response's text when there's no
    // statusText (HTTP/2), so it's used only when it's short
    var reason = response.statusText;
    var libraryMessage = httpError && httpError.message;
    if (!reason && libraryMessage && libraryMessage.length <= 60 && libraryMessage.indexOf('\n') === -1) {
        reason = libraryMessage;
    }
    return response.status + ' ' + (reason || 'Error');
}

/**
 * A rejected call. For an error response, `status` is the HTTP status, `body` the parsed body (a submission's
 * `polling_timeout` 504 has the submission's ID in `body.error.submission_id`) and `response` the response's status,
 * headers and body. A request that didn't complete has no `status`. `error` is the HTTP library's own error.
 */
export class ApiError extends Error {
    constructor(error, response) {
        super(response ? responseMessage(response, error) : (error && error.message) || 'The request failed');
        this.name = 'ApiError';
        // Babel compiles the class to ES5, where a subclass of Error needs its prototype back for instanceof
        Object.setPrototypeOf(this, ApiError.prototype);
        if (response) {
            this.status = response.status;
            this.statusText = response.statusText;
            this.body = response.body;
            this.response = response;
        }
        this.error = error;
    }
}
