BNY Finserv Private Limited
DISPUTE RESOLUTION AND REFUND & RETURN POLICY

**Document Information**

**Document Review**

| Name | Role | Action | Date |
| --- | --- | --- | --- |
| Hari Prasadh | Chief Nodal Officer | Prepared | 25-Sep,2026 |
| Anubha Jain | Head of Risk & Compliance | Prepared | 28-Sep,2026 |

**Document Approval Matrix**

| Name | Role | Action | Date |
| --- | --- | --- | --- |
| Prarit Gupta | Director | Approved | 12-Jan-26 |
| Sandeep Kumar (CEO) | Board of Directors | Approved | 30-Sep-26 |
| Retaish Dagar (CBO) | | | |

**Effective Date: 30th Sept, 2026**
**Version: 2.0**

# Background

BNY Finserv Private Limited (hereinafter referred as ‘Windype’ or ‘the Company’) has developed payment solutions for online merchants and banks in the capacity of a Payment Gateway. It further intends to expand its payments offering by entering into the payment aggregation line of business.

On March 17, 2020, the Reserve Bank of India (‘RBI’) had published Guidelines on Regulation of Payment Aggregators and Payment Gateways (‘PA Guidelines’). Windype understands that customer satisfaction is of utmost importance in the service industry. In order to deliver a high level of enriched customer experience, the Company has implemented Dispute Resolution And Refund & Return Policy (’the Policy’) with the approval of its Board of Directors (‘the Board’). The Policy has been put in place with an objective of enabling dispute resolution and refund & return concerns of the customer. The Policy has been drafted in line with the objectives of the Company and the PA Guidelines.

The company shall ensure that this Policy is read in conjuction with applicable RBI directions/guidelines governing Payment Aggregators, customer protection, failed transactions, dispute resolution, refunds, chargebacks, grievance redressal, Online Dispute Resolution (ODR), and any other applicable regulatory requirements, as amended from time to time. IN case of any conflict between this Policy and applicable regulatory requirements, the regulatory requirements shall prevail

This Policy will be made available on the website of the Company, which eventually can be accessed at <link under development> by all the merchants/customers.

# Dispute Resolution Process

Customers may raise dispute for the reasons such as:

+ a. Transaction amount is different
+ b. Request is made for the copy of the receipt
+ c. Product defective / damaged / not as advertised
+ d. Alleged fraud under investigation by the acquirer.
+ e. Multiple charges for the same order
+ f. Merchant fails to refund on return / cancellation
+ g. Customer didn’t engage / authorize transaction
+ h. Merchandise / Service not delivered.
+ i. Cardholder not in possession of card used for transaction
+ j. Order was cancelled
+ k. Customer paid for order by another method

## How we manage disputes at Windype

Only the customer or Windype can raise disputes. Every merchant can view the disputes raised against their transactions by navigating to <link under development> . We also provide the merchant with updates and a portal to submit required documents for the dispute raised against their transactions.

**What are the Supporting Documents accepted for Dispute Resolution?**

Windype may require a set of supporting documents from merchants for resolving disputes. These could include, but are not limited to:

+ 1. proof of delivery records
+ 2. cancellation policy
+ 3. refund details

Disputes/chargebacks received through the acquiring bank, card network, UPI ecosystem, NPCI or other payment system/network participants shall also be processed by Windype in accordance with the applicable rules, procedures, reason codes and prescribed timelines of the relevant payment system/network.

The merchant shall be provided a reasonable opportunity to submit supporting documents within the prescribed timeline. Failure by the merchant to provide the required documents within the prescribed timeline may result in the dispute being processed based on the information available with Windype and/or the applicable payment system/network.

Windype may place appropriate holds, reserves or adjustments against merchant settlements where permitted under the applicable merchant agreement and payment-system rules, including in cases involving chargebacks, refunds, suspected fraud or unresolved disputes.

This gives you much stronger merchant-risk protection.

## Supporting Documents

**Existing Text**

Windype may require a set of supporting documents from merchants...

Depending on the nature of the dispute, Windype may request additional information/documents, including but not limited to transaction records, order details, customer communication, invoice, proof of delivery, delivery tracking details, refund confirmation, cancellation records, terms and conditions accepted by the customer, customer authentication/consent records and other relevant evidence.

Documents shall be submitted within the timeline communicated by Windype or prescribed by the relevant payment network/acquirer.

All supporting documents and records shall be retained in accordance with Windype's applicable Data Retention Policy, legal requirements and payment-network requirements.

# Dispute Resolution

Disputes can have only 4 status in Windype’s system:

+ 1. Open – Where the dispute is being investigated and no decision has been reached on the correctness or otherwise of the complaint.
+ 2. In progress - Where the dispute raised is being actioned and this is an interim which will eventually resolve into a terminal state.
+ 3. Chargeback- This status shows that the dispute has been resolved in favour of the customer
+ 4. Closed – This shows that the dispute has been resolved in favour of the merchant.

Open disputes can be moved to chargeback or closed but once a chargeback or closed status is applied the same cannot be changed.

# Refund Processing Timelines

Windype strictly follows the RBI guidelines on timelines for handling customer grievances, issuing refunds in accordance with Harmonisation of Turn Around Time (TAT) and customer compensation for failed transactions using authorised Payment Systems. This includes transactions charged to customers but not returned to Payment Aggregator and, in turn, to merchants, hence no services are rendered.

This reconciliation happens with us sending banks the records of all failed transactions on a T+1 basis to initiate necessary refunds

## Typical Refund Process

+ 1. Merchant raises a request for refund through the /Refund API of Windype
+ 2. Once the refund is received, Windype shall programmatically initiate a refund with its respective acquiring bank partners
+ 3. Once the refund is initiated, the customer is immediately informed about the successful refund processed into their source instrument. As is the industry standard, UPI refunds are processed instantly into the customer VPA, cards take 3 - 5 days for the funds to be credited into the customer account.

## Timelines

Card Transaction - Windype believes in avoidance of an issue by proactively implementing the right technology related to potential issues that may result in a dispute. In this regard, Windype foresees a scenario where a customer card is debited but the status is not known to the merchant resulting in service non-delivery. To avoid this situation the organisation makes a 3 way approach to inform the merchant on the status of the transaction vide

+ → Transaction API response - In the both the synchronous and asynchronous flows, the transaction status is communicated as part of the transaction API response
+ → Transaction Status API - Windype API suite provides a dedicated transaction status API which can be polled by the merchant to verify real time transaction status
+ → Webhook notification - The organisation provides an HTTP post mechanism to notify the merchant on the provided webhook with real time transaction status
+ → Time to live (TTL) Window - The organisation has a configurable time to live window for each transaction. The default status is kept at 1 hour which implies that any transaction which may be authorised after this window is auto refunded to avoid customer inconvenience

UPI Transaction - The organisation has a real time status monitoring system to poll and check the transaction. For deemed approved status transactions, the organisation intends to use the NPCI status APIs for real time verification. Further the organisation will support NPCI dispute resolution framework and adhere to the timelines mentioned there

Compensation for Delay - The organisation is fully aware of the compensation of ₹ 100/Day if delay beyond T+1 or T+5 timelines as may be the nature of the transaction and will fully adhere and bear such cost should there be an unwarranted delay beyond all reasonable measures put in place.

# Escalations Matrix

| Level | Name | Contact Details |
| --- | --- | --- |
| Service Assurance Officer | Prarit Gupta | prarit.gupta@bnypay.in |
| Chief Grievance Officer/ Nodal Officer | Hari Prasadh | nodalofficer@bnypay.in hari.prasadh@bnypay.in |
| Banking Ombudsman | Respective Banks | Directly sourced from bank website |

If the customer remains dissatisfied with the response or the reply from Windype or the complaint is unresolved post escalations across the three levels mentioned above, then they may directly approach the Reserve Bank of India ombudsman scheme redressal of their complaints at below address:

Reserve Bank of India,
Address is available at : https://rbidocs.rbi.org.in/rdocs/Content/PDFs/AAOOSDT31012019.pdf

# Exclusions

We are unable to take up for consideration and disposal as ‘Customer Complaint’ the following instances.

- Anonymous complaints without proper supporting details;
+ Matters involving decisions in which the complainant has not been affected either directly or indirectly;
- Matters that are sub-judice or where any judicial authority had passed an order;
- Cases which have been reported as fraud and/or is under investigation by government authority like Police Authority, Tax Authority etc. or where the authority has already taken a view on the subject matter, after investigation;
- A complaint which has already been disposed by Windype

# Approval

This Policy was reviewed and approved by the Board of Directors of BNY Finserv Pvt. Ltd. and is effective from 30 September 2026.

**Approved By**

Authorized Signatory
Board of Directors
BNY Finserv Pvt Ltd

Sandeep Kumar
Digitally signed by Sandeep Kumar
Date: 2026.10.12 17:09:39 +05'30'

Retaish
Digitally signed by Retaish
Date: 2026.10.12 17:10:32 +05'30'
