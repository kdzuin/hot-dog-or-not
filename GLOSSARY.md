# Glossary

**Image**: The picture an Operator submits for inspection.

**Operator**: The person who submits an Image and receives the Inspection record.

**Inspection**: One run of the Classifier on one Image. It ends in a Verdict or in an Error.

**Classifier**: The service that decides if an Image shows a hot dog. In the MVP it is a mock.

**Verdict**: The definitive result of an Inspection. It is always one of two values: "Hot Dog" or "Not Hot Dog". There is no third value.

**Confidence**: How sure the Classifier is about a Verdict. It qualifies the Verdict. It never changes it.

**Error**: An Inspection that cannot give a Verdict, for example a wrong file type or a Classifier failure. An Error is not a Verdict.

**Inspection record**: The traceable record of one Inspection: Inspection ID, timestamp, Verdict, Confidence, Classifier version, and Image hash.

**Handover**: Moving an Inspection from a desktop to a phone camera by a QR code.

**Verification**: A check by a third party, such as a client or an auditor, that an Inspection record with a given Inspection ID is genuine. It shows the record or "not found".

_Avoid_: "analysis" for Inspection; "result" for both Verdict and Error; "prediction" or "label" for Verdict.
