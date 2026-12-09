import { SQSHandler } from "aws-lambda";


export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    const recordBody = JSON.parse(record.body);
    const snsrecord = recordBody.requestPayload.Records[0].Sns;
    console.log("Failed Event" , snsrecord.Message); 
    console.log("Attributes: ", JSON.stringify(snsrecord.MessageAttributes));
    console.log("Error: ", JSON.stringify(recordBody.responsePayload));
}
}
