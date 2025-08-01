API keys
SumUp uses API keys to authenticate the API requests. You can create new keys in the API keys account page.

Secret API keys are short static tokens that are passed in the Authorization header to authenticate the requests.

curl https://api.sumup.com/v0.1/me -H 'Authorization: Bearer sup_sk_XXX'

OAuth 2.0
OAuth 2.0 is an industry-standard authorization protocol that allows for control over an application’s scope, and authorization flows across multiple devices. OAuth 2.0 allows you to access API on behalf of other users after they grant you the permission.

SumUp supports two OAuth 2.0 authorization flows:

The authorization code flow to request permissions from other users
The client credentials flow to authenticate as yourself
As with the API keys, the access token that you obtain after finishing the OAuth 2.0 flow is passed in the Authorization header.

curl https://api.sumup.com/v0.1/me -H 'Authorization: Bearer at_classic_XXX'
Most of the popular programming languages have libraries that support OAuth 2.0 protocol. We highly recommend that you use one of the existing reputable implementations.

Authorization code flow
This flow enables applications to request permission from a SumUp merchant to act on their behalf. The requested scopes define what your application is allowed to do.

To initiate the flow, your application redirects a user to the SumUp authorization server with the request authorization endpoint.

curl --request GET \
  --url 'https://api.sumup.com/authorize?response_type=code&client_id=fOcmczrYtYMJ7Li5GjMLLcUeC9dN&redirect_uri=https://sample-app.example.com/callback&scope=payments user.app-settings transactions.history user.profile_readonly&state=2cFCsY36y95lFHk4'
The request will trigger an authorization prompt describing which application is requesting authorization from the user.

If the user denies and clicks the Cancel button on the request, the authorization server will not generate an authorization code and will instead return an error parameter with an access_denied value instead.

Once the user accepts your authorization request, the authorization server redirects the user back to your application by using the registered URI you specified in the redirect_uri at the initial GET request. The response will return with additional parameters, such as code and state. The code parameter is mandatory for retrieving an access token.

This is an example of the response received after a successful authorization:

curl --request GET \
  --url 'https://sample-app.example.com/callback?code=be366ce9fccd0c337d1da29b31d06dd1135ab95401562883&state=2cFCsY36y95lFHk4'
To retrieve your access token you must next make a request to the retrieve a token endpoint with a Content-Type: application/x-www-form-urlencoded header, like so:

cURL
PHP
curl -X POST \
  https://api.sumup.com/token \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'grant_type=authorization_code'\
  -d 'client_id=fOcmczrYtYMJ7Li5GjMLLcUeC9dN'\
  -d 'client_secret=717bd571b54297494cd7a79b491e8f2c1da6189c4cc2d3481380e8366eef539c' \
  -d 'code=be366ce9fccd0c337d1da29b31d06dd1135ab95401562883'
In a response you will receive access_token, refresh_token, token_type, and expires_in.

{
  "access_token": "565e2d19cef68203170ddadb952141326d14e03f4ccbd46daa079c26c910a864",
  "refresh_token": "d180031bfe9bac36c336e5746637810272546865e9c9586012f462a56f3fe9af",
  "token_type": "Bearer",
  "expires_in": 3600
}
The access_token can be used in the Authorization header with Bearer scheme to authorize calls to SumUp services. You can use the refresh_token to get a new access_token when it expires without the user’s interaction (see Refresh token flow below).

Refresh token flow
To refresh the access token send a request to the retrieve a token endpoint with the refresh token you've received when completing the Authorization code flow. Access tokens can expire for many reasons, such as if the user changes their password or revokes the app access.

Your request must contain the header Content-Type: application/x-www-form-urlencoded.

cURL
PHP
curl -X POST \
  https://api.sumup.com/token \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'grant_type=refresh_token'\
  -d 'client_id=fOcmczrYtYMJ7Li5GjMLLcUeC9dN'\
  -d 'client_secret=717bd571b54297494cd7a79b491e8f2c1da6189c4cc2d3481380e8366eef539c' \
  -d 'refresh_token=d180031bfe9bac36c336e5746637810272546865e9c9586012f462a56f3fe9af'
A sample response to the above request would look like this:

{
  "access_token": "565e2d19cef68203170ddadb952141326d14e03f4ccbd46daa079c26c910a864",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "d180031bfe9bac36c336e5746637810272546865e9c9586012f462a56f3fe9af"
}
In a response you will receive new access_token that is valid for expires_in seconds and a new refresh_token. Make sure to store the new refresh_token for successive refreshes.

By default, refresh tokens are valid for a period of 6 months. After your refresh_token expires, you need to go through all steps in the Authorization code flow again to obtain a valid access token and a new refresh token. A new refresh token will also be issued when a valid refresh token is used within 30 days prior to its expiration. The new refresh token will be valid for another 6 months.

Authorization scopes
Authorization scopes define what an application intends to do on a merchant's behalf. A required set of scopes may be passed as a space-separated list in authorization request. When scopes are omitted, the default are granted. If additional scopes are required, a new access_token has to be collected via the Authorization code flow.

Scope name	Default	Access Level	Description
transactions.history	yes	merchant	Allows you to view the transactions and transaction history for a specific merchant user's account.
user.app-settings	yes	merchant	Allows you to view and modify the SumUp mobile application settings for a specific merchant user's account.
user.profile_readonly	yes	merchant	Allows you to view the profile details for a specific merchant user's account.
user.profile	no	merchant	Allows you to modify the profile details of a specific merchant user's account.
user.subaccounts	no	merchant	Allows you to view and modify the profile details of a subaccount created for a specific merchant user's account. Subaccounts are user accounts for employees of a merchant and can be granted different permissions by the holder of the main merchant user's account.
user.payout-settings	no	merchant	Allows you to view and modify the payout settings for a specific merchant user's account.
products	no	merchant	Allows you to view and modify the product store for a specific merchant user's account. This includes the products, shelves, prices, and VAT rates available in the merchant's product store.
restricted payments	no	feature	Allows you to make payments by creating and processing payment checkouts.
restricted payment_instruments	no	feature	Allows you to save customers and tokenize their payment cards for a specific merchant user's account.
Restricted scopes must be enabled by SumUp for your application. To do that, contact us.

Client Credentials flow
In the Client credentials flow, your application requests an access token without requesting authorization from a merchant user. As a result, when you use this flow, your application is not authorized to access any data that is associated with a merchant user's account, such as transactions or saved customers and tokenized payment cards. In other words, you can only process payments for merchant accounts with an access token obtained via this grant flow.

To request an access token for this flow you need to make a request to the retrieve a token endpoint.

Your request must contain the header Content-Type: application/x-www-form-urlencoded.

Following is a sample request for obtaining a new access token for the Sample App application with your client credentials. In this sample, the client credentials are passed as request parameters.

cURL
PHP
curl -X POST \
  https://api.sumup.com/token \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'grant_type=client_credentials'\
  -d 'client_id=fOcmczrYtYMJ7Li5GjMLLcUeC9dN'\
  -d 'client_secret=717bd571b54297494cd7a79b491e8f2c1da6189c4cc2d3481380e8366eef539c'
In the client credentials flow, the authorization server does not send a refresh token because you can always request a new access token with a single request to it.

A sample response to the above request would look like this:

{
  "access_token": "ae925074d2b826fbb505c84ebff8e409311a2d8bd211003210926d62a8ff",
  "token_type": "Bearer",
  "expires_in": 3600
}


Response Handling
Once an API call is submitted to SumUp, you will receive a response informing you if your request has been successful or not. In most cases the HTTP codes are accompanied by a response body in JSON format.

Returned codes in the 2xx range indicate success. Returned codes in the 4xx range indicate errors where the information provided results in a failure. Returned codes in the 5xx range are rare and indicate server-side errors.

Successful requests
Successfully processed requests return one of the following HTTP status codes: 200 OK, 201 Created, 202 Accepted, 204 No Content. Depending on the use case response bodies may not be present at all. A response body can look like this:

{
  "next_step": {
    "url": "https://dummy-3ds-gateway.com/cap?RID=1233&VAA=A",
    "method": "POST",
    "redirect_url": "https://mysite.com/completed_purchase",
    "mechanism": "iframe",
    "payload": {
      "PaReq": "eJxVUttu2zAM/RXDr4MjyY5dO6BVuE27FZuDZHGG9VGRmMSFb/..f16+jLt/gPhUvGGw==",
      "MD": "b1a536c0-29b9-11eb-adc1-0242ac120002"
    }
  }
}
Client-side issues
4xx are occasions where you can take action to correct your application requests. Typically, these codes are returned upon user error, such as invalid API calls, incorrect values, missing parameters, etc. The response you receive will provide an indication to the root cause that triggered it. Here's an example of a 4xx response:

{
  "message": "Validation error",
  "error_code": "MISSING",
  "param": "merchant_code"
}


Steps
1. Create a checkout
To create a new checkout resource, make a POST request to the https://api.sumup.com/v0.1/checkouts endpoint.

This request must be made in a server-to-server communication between your server and SumUp API.

The request body should be a JSON object with the following minimum details:

The table below lists only the required parameters for the request. For a full list of the available parameters, see the API Reference.

Attribute name	Description
checkout_reference	A unique string identifying the payment in your system. It must be unique for your application.
amount	The amount for which the payment is made.
currency	The three-letter ISO4217 code of the currency in which the payment is made. The value must match the currency registered for the specified merchant (see merchant_code).
merchant_code	The code of the registered SumUp merchant the payment is made.
Following is a sample request for creating a new checkout resource:

cURL
Go
PHP
curl -X POST \
  https://api.sumup.com/v0.1/checkouts \
  -H 'Authorization: Bearer $SUMUP_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
        "checkout_reference": "CO746453",
        "amount": 10,
        "currency": "EUR",
        "merchant_code": "ME7RMQN3",
        "description": "Sample one-time payment"
      }'
The response contains a JSON body with the details of the created checkout resource. What you need to note in the response is the identifier of the resource - you will need it for all operations that you perform with the resource, such as completing it in the next step.

The resource identifier is returned in the id attribute, or f14425c6-8bc1-4d02-957c-47573f762828 in the sample response below. The status attribute shows that the payment for this resource is pending and will be processed when you complete the checkout with the payment instrument details.

{
  "checkout_reference": "CO746453",
  "amount": 10,
  "currency": "EUR",
  "merchant_code": "ME7RMQN3"
  "description": "Sample one-time payment",
  "id": "f14425c6-8bc1-4d02-957c-47573f762828",
  "status": "PENDING",
  "date": "2018-09-28T13:47:01.832Z",
  "transactions": []
}
2. Complete a checkout
To complete the checkout and trigger the payment, make a PUT request to the https://api.sumup.com/v0.1/checkouts/{id} endpoint, where the value of the {id} path parameter is the identifier of the checkout resource.

This request must be made from your client, not from your server.

The request body should be a JSON object with the payment type (card) and the payment card details. For more information about the request, see the API Reference.

Following is a sample request for completing the checkout from Step 1:

cURL
Go
curl -X PUT \
  https://api.sumup.com/v0.1/checkouts/f14425c6-8bc1-4d02-957c-47573f762828 \
  -H 'Authorization: Bearer $SUMUP_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
        "payment_type": "card",
        "card": {
          "name": "Boaty McBoatface",
          "number": "4200000000000042",
          "expiry_month": "12",
          "expiry_year": "23",
          "cvv": "123"
        }
      }
The response contains a JSON body with the details of the processed checkout resource in which the attributes related to the payment outcome are populated:

{
  "checkout_reference": "CO746453",
  "amount": 10.0,
  "currency": "EUR",
  "merchant_code": "ME7RMQN3",
  "description": "Sample one-time payment",
  "id": "f14425c6-8bc1-4d02-957c-47573f762828",
  "status": "PAID",
  "date": "2018-09-28T13:47:01.832Z",
  "transaction_code": "TFDCP3FLQ7",
  "transaction_id": "19aa3cca-89f6-42d2-b462-463b0b53e959",
  "transactions": [
    {
      "id": "19aa3cca-89f6-42d2-b462-463b0b53e959",
      "transaction_code": "TFDCP3FLQ7",
      "merchant_code": "ME7RMQN3",
      "amount": 10.0,
      "vat_amount": 0.0,
      "tip_amount": 0.0,
      "currency": "EUR",
      "timestamp": "2018-09-28T13:48:28.768Z",
      "status": "SUCCESSFUL",
      "payment_type": "ECOM",
      "entry_mode": "CUSTOMER_ENTRY",
      "installments_count": 1,
      "auth_code": "585388",
      "internal_id": 24118507
    }
  ]
}



Create a customer
A customer resource is a representation of a person or business that is paying for a product or service. It contains information such as their name, contact details, postal address, as well as a unique identifier that is relevant to your business logic (customer_id).

To create a new customer resource, make a POST request to the https://api.sumup.com/v0.1/customers endpoint.

Example of such request:

curl -X POST \
  https://api.sumup.com/v0.1/customers \
  -H "Authorization: Bearer $SUMUP_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
  "customer_id": "MYCUSTOMERID-123",
  "personal_details": {
    "address": {
      "city": "Venice",
      "state": "California",
      "country": "US",
      "line1": "606 Venezia Ave",
      "line2": "Front",
      "postal_code": "90291"
    },
    "birthdate": "1949-11-11",
    "email": "thedude@example.com",
    "first_name": "Jeffrey",
    "last_name": "Lebowski",
    "phone": "+1 310-555-1234"
  }
}'
For more details see the create a customer endpoint.

Create a checkout for saving cards
The checkout resource is a representation of a payment that is being made by a customer. It contains information such as the amount, currency, and a unique identifier that is relevant to your business logic (checkout_reference).

The flow is initiated with the create a checkout endpoint. It is important to pass the customer_id parameter in this step, for future linking to a payment instrument. Additionally, a purpose parameter is passed to indicate the payment type as card on file and process an authorization charge of the checkout amount indicated, which is instantly reimbursed.

To create a new checkout resource, make a POST request to the https://api.sumup.com/v0.1/checkouts endpoint.

Example of such request:

curl -X POST \
  https://api.sumup.com/v0.1/checkouts \
  -H "Authorization: Bearer $SUMUP_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "checkout_reference": "CO746453",
        "amount": 100,
        "currency": "EUR",
        "merchant_code": "MDUDGLRX"
        "description": "My checkout",
        "customer_id": "MYCUSTOMERID-123",
        "purpose": "SETUP_RECURRING_PAYMENT"
      }'
For more info see the create a checkout endpoint.

Collecting consent with the payment widget
The SumUp's payment widget is a JavaScript library that allows you to process checkouts and collect card details in a secure way.

Once you have a checkout id, you can mount the payment widget into your website and collect the card details.

<div id="sumup-card"></div>
<script
  type="text/javascript"
  src="https://gateway.sumup.com/gateway/ecom/card/v2/sdk.js"
></script>
<script type="text/javascript">
  SumUpCard.mount({
    id: 'sumup-card',
    checkoutId: `${checkout_id}`, // Ex: '2ceffb63-cbbe-4227-87cf-0409dd191a98'
    onResponse: function (type, body) {
      console.log('Type', type);
      console.log('Body', body);
    },
  });
</script>
Upon mouting the payment widget with a recurring purpose checkout you should see the following screen:

Card on file with payment widget

The user will be prompted to enter their card details, give consent to store their card details and complete the checkout.

If the previous operation is successful, and the card is stored, a token representing a payment instrument is created (AKA tokenized card).

The checkout process response contains the newly created payment instruments but you can fetch the list of tokenized cards of a customer by requesting them via the list payment instruments endpoint.

curl -X GET \
  "https://api.sumup.com/v0.1/customers/${CUSTOMER_ID}/payment-instruments" \
  -H "Authorization: Bearer $SUMUP_API_KEY" \
  -H "Content-Type: application/json;charset=UTF-8"
Subsequent payments with a payment instrument
To process future subsequent payments with a token by passing a payment instrument as the token parameter of the checkout request and payment_type as card.

Example of such request:

curl -X PUT \
  "https://api.sumup.com/v0.1/checkouts/${CHECKOUT_ID}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $SUMUP_API_KEY" \
  -d '{
    "payment_type": "card"
    "token": "${token}",
  }'



  Payment Widget
SumUp provides a payment widget for easier processing of checkouts on your website.

The payment widget lets you collect card and alternative payment method information from your customers. For the card method, the payment widget dynamically recognizes the card brand and shows the respective brand icon.

A secure HTTPS connection is used to submit the payment information. To ensure an uninterrupted experience, without browser warnings on content being served through non-secure web pages, we highly recommend you serve your page containing the payment data form via HTTPS as well.

You can experience the payment widget‘s functionality by using the interactive demo below (no real charges will occur)


visa, mastercard or american express
Pay with Credit/Debit Card

Name on card
Card number

Expiration date
Security code
Pay 123.45 €
powered bySumup
Compliance
Payment Card Industry
By using SumUp's payment widget for your business, you comply with the Payment Card Industry (PCI) standards and you do not need to worry about storing or sending sensitive information such as card details to our servers.

Payment Services Directive 2
Strong Customer Authentication (SCA) is part of a Payment Services Directive (PSD) 2 regulation in Europe which requires changes to how customers authenticate online payments. To ensure that SCA requirements are met, card transactions need to use two-factor authentication like 3D Secure where customers are typically directed to their bank’s website to approve the payment, or a code is sent to their phone, or they need to confirm the payment through the banking app on their phone.

SumUp’s card widget is PSD2 SCA compliant and supports 3D Secure 2, provided the individual customers’ banks support it. In cases where they don’t, the authentication falls back to 3D Secure 1. Regardless of the version of 3D Secure, these additional security layers reduce fraud while ensuring a seamless checkout experience for customers.

Integration
In order to integrate the payment widget on your website, you simply need to include the sdk.js script on your payment page.

<script src="https://gateway.sumup.com/gateway/ecom/card/v2/sdk.js"></script>
Once the script is loaded you have access to a global variable SumUpCard, that has a mount method which renders the available payment methods.

You need the following lines of code to integrate the payment form to your web page. First create a checkout and use the returned id from the response in the code below. The payment widget makes a request to execute the checkout and after the request is completed you get a response based on the callback function configured.

<div id="sumup-card"></div>
<script
  type="text/javascript"
  src="https://gateway.sumup.com/gateway/ecom/card/v2/sdk.js"
></script>
<script type="text/javascript">
  SumUpCard.mount({
    id: 'sumup-card',
    checkoutId: '2ceffb63-cbbe-4227-87cf-0409dd191a98',
    onResponse: function (type, body) {
      console.log('Type', type);
      console.log('Body', body);
    },
  });
</script>
Configurations
The payment widget allows you to customize certain properties on the card display. Listed below are the available configuration properties. If you wish to use other than the default ones, you should provide them to the SumUpCard.mount method.

SumUpCard.mount({
  checkoutId: '...',
  // 'config-name': 'config-value'
});
Name	Description	Value	Default Value	Required
checkoutId	The unique ID you receive once you create a checkout.	string	no default value	yes
onResponse	The callback function that will be called when you receive a response from the payment form. The first parameter is one of the following:
sent - the form is sent to the server for processing. The second parameter contains information about the last four digits of the card's number and the card's scheme.
invalid - trying to submit the form but there are validation errors.
auth-screen - the user is prompt to authenticate the payment.
error - the server responded with error. The second parameter gives more information about the error.
success - successful result returned by the checkout endpoint which does not always mean the transaction was successful. We recommend verifying the checkout status on your server. The second parameter contains the response from the endpoint.
fail - failed result returned by the checkout endpoint, can occur when the user cancels the payment form or the session has timed out.
function	null	no
onLoad	The callback function that will be called when the card widget is loaded.	function	null	no
onPaymentMethodsLoad	The callback is called when the payment methods are loaded for the given checkoutId. Usually used for when the host page needs to change depending on the payment methods available.

Payment methods can be filtered in order to limit those shown by the widget. return the list of payment methods for the widget to render as an Array of Strings. E.g. to show only Boleto, when available: () => ['boleto'];	function	null	no
onChangeInstallments*	The callback function that will be called when the user changes the dropdown for installments. The first and only parameter will be the number of selected installments. (showInstallments must be enabled).	function	null	no
showSubmitButton	Displays or hides the form's submit button.	boolean	true	no
showFooter	Displays or hides "Powered by SumUp" label.	boolean	true	no
showInstallments*	Displays or hides a dropdown for choosing installments. Once enabled this overrides any value of the configuration installments and will not display amount on the submit button.	boolean	false	no
showZipCode**	Displays or hides ZIP code input field. It is mandatory for merchant users from USA.	boolean	false	no
showEmail	Displays or hides email input field. At some time in the future it'll be a mandagory field for every integrator because of the SCA.	boolean	false	no
email	Alternative way (to showEmail) to pass user's email if for example you know it from a previous step in your application. This configuration doesn't display additional input fields. If for some reason both showEmail and email are passed the email will have no effect over the displayed input field.	string	null	no
installments*	The number of installments with which the transaction should be processed.	number
[1 .. 12]	null	no
maxInstallments*	The maximum amount of installments in the selector displayed by the widget.	number
[1 .. 12]	12	no
id	id of the element that you wish to render the card widget in. Example: <div id="sumup-card"></div>	string	"sumup-card"	no
donateSubmitButton	Changes the text of the submit button to "Donate".	boolean	false	no
amount	The amount you want to be displayed on the submit button. Requires currency and locale to take effect.	string	null	no
currency	The currency for the amount you want to be displayed on the submit button.	One of: "EUR", "BGN", "BRL", "CHF", "CZK", "DKK", "GBP", "HUF", "NOK", "PLN", "SEK", "USD"	null	no
locale	Translates all texts into the given locale. Also specifies the formatting of the amount and currency.	One of:
"bg-BG", "cs-CZ", "da-DK", "de-AT", "de-CH", "de-DE", "de-LU", "el-CY", "el-GR", "en-GB", "en-IE", "en-MT", "en-US", "es-CL", "es-ES", "et-EE", "fi-FI", "fr-BE", "fr-CH", "fr-FR", "fr-LU", "hu-HU", "it-CH", "it-IT", "lt-LT", "lv-LV", "nb-NO", "nl-BE", "nl-NL", "pt-BR", "pt-PT", "pl-PL", "sk-SK", "sl-SI", "sv-SE"	"en-GB"	no
country	Sets the country where the user account is from.	One of: "AT", "BE", "BG", "BR", "CH", "CL", "CO", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GB", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "NO", "PL", "PT", "RO", "SE", "SI", "SK", "US"	null	no
googlePay	Required for accepting payments with the widget via Google Pay:
merchantId is a value provided by Google after registration. (not to be confused with your SumUp merchantCode)
merchantName is visible to the customer on the Google Pay payment flow.
For more details check Google Pay merchantInfo documentation.	{merchantId: string, merchantName: string}	null	no
* Installments are available only to merchant users in Brazil.
** ZIP code is required only for merchant users in the USA.

Methods
Name	Description	Parameters	Return Type
mount	Initializes and renders the payment form.	JSON object with a configuration.	Returns object that contains three methods: submit, unmount and update.
submit() method will submit the form.
unmount() method will destroy the card.
update({}) method will dynamically change some configurations, it accepts one argument which has to be an object with at least one of the following configuration keys: checkoutId, email, amount, currency or installments.
Alternative Payment Methods
Depending on the country a merchant is registered in, Alternative Payment Methods (APMs) are available for accepting payments from your customers. Please note, the show* configuration properties from the widget configurations do not apply to APMs. The APMs will only render fields applicable to the respective payment method.

You can begin offering APMs to your customers, once you are onboarded as a merchant. Request assistance with getting onboarded for APMs through our contact form.

Instalments are not applicable to Alternative Payment Methods.

Custom Styling
Custom styling to most of the SumUp Payment Card Widgets' elements is enabled by querying the data-sumup-id attribute. To get all elements with the data-sumup-id attribute, query the DOM with document.querySelectorAll('[data-sumup-id]').

Here's an example of updating styles for one of the queryable elements:

[data-sumup-id='widget__container'] {
  color: red;
  line-height: 18px;
}
You can also style child elements to those with the data-sumup-id, by chaining their tag or other uniquely identifiable attribute.

Elements like Payment Selector have some additional items you can query to extend your customisations. To style a specific Payment Selector, you need to appoint the data-sumup-item=${payment.id}.

[data-sumup-id='payment_option'][data-sumup-item='blik'] {
  display: none;
}
Using your own submit button
If you need to use your own submit button you can achieve this by following the example below:

<button id="custom-submit-button" class="custom-button">Pay your order</button>
<script type="text/javascript">
  document.addEventListener('load', function () {
    var sumupCard = SumUpCard.mount({
      checkoutId: '2ceffb63-cbbe-4227-87cf-0409dd191a98',
      onResponse: function (type, body) {
        console.log('Response from client', res);
        // Verify the checkout is processed correctly.
        // Display success message to the user and destroy the SumUpCard object:
        sumupCard.unmount();
      },
      showSubmitButton: false,
    });
  });
  document
    .getElementById('custom-submit-button')
    .addEventListener('click', function (event) {
      sumupCard.submit();
    });
</script>
Handling strict Content Security Policies
Pages with strict Content Security Policies (CSP), may experience issues with styles or images when rendering the SumUp payment widget. This section contains the necessary adjustments to render the payment widget properly.

To confirm your issue is related to CSP, check your browser's console for an error message of this nature:

Refused to apply inline style because it violates the following Content Security Policy directive: "style-src 'self' *** Either the 'unsafe-inline' keyword, a hash ('sha256-47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU='), or a nonce ('nonce-...') is required to enable inline execution.

Required Configurations
In order to properly render the card widget with CSP in place, you must whitelist the following URLs for your application:

Content Type	URL
SDK & API	'https://*.sumup.com'
Images	'data:', 'https://static.sumup.com'
Additionally to the above, nonce is required to make inline styles work on your host page. For more information view the CSP docs.

Here’s an example implementation with nonce:

const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);

const port = process.env.PORT || 4000;

const crypto = require('crypto');

// Resources
const apisToConnect = ['https://gateway.sumup.com', 'https://api.sumup.com'];

const imagesResources = [
  'data:', // inline icons
  'https://static.sumup.com',
  // For generated barcodes

  'https://api.sumup.com',
];

const scriptsResources = [
  'https://gateway.sumup.com',
  // PLUS nonce-$HASH
];

const stylesResources = [
  // nonce-$HASH
];

const framesResources = ['https://gateway.sumup.com'];

app.get('/', (req, res) => {
  const nonce = crypto.randomBytes(16).toString('base64');
  res.setHeader(
    'Content-Security-Policy',
    `default-src 'self';` +
      ` connect-src 'self' ${apisToConnect.join(' ')};` +
      ` img-src 'self' ${imagesResources.join(' ')};` +
      ` script-src 'self' ${scriptsResources.join(' ')} 'nonce-${nonce}';` +
      ` style-src 'self' 'nonce-${nonce}';` +
      ` frame-src 'self' ${framesResources.join(' ')};`,
  );

  // <script type="text/javascript" src="http://localhost:8003/sdkv2.js"></script>
  res.send(`
    <h1>Test CSP</h1>
    <div>Test using generated nonce: ${nonce}</div>
    <div id="sumup-card"></div>
    <script type="text/javascript" nonce="${nonce}">
      (window.SumUpPayment).mount({
        nonce: "${nonce}",
        checkoutId: '7538e178-c8c1-43a1-8eef-c29ab608edd1',
        onResponse: function(type, body) {
          console.log('Type', type);
          console.log('Body', body);
        }
      });
    </script>
    <a href="/without-nonce">See without nonce</a>
    <div>Footer</div>
 `);
});

server.listen(port, () => {
  console.log('listening on:', port);
});