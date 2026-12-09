/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event  } from "../shared/types";
import { createDDbDocClient } from "../shared/db";
import { VenueType, EventType } from "../shared/types";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for (const record of event.Records) {
    const message: Event = JSON.parse(record.Sns.Message);
    const venueType = record.Sns.MessageAttributes.venue_type.Value.toString() as VenueType;
    const eventType = record.Sns.MessageAttributes.event_type.Value.toString() as EventType;

    if (eventType == "Sport" && venueType == "Theatre") {
      throw new Error("Invalid event type and venue type combination, Sport cant be held in a Theatre");
    }
    

    const item: DBEventItem = {
      ...message,
      venueType,
      eventType,
      ticketsSold: 0,
    };

    await ddbDocClient.send(
      new PutCommand({
        TableName: process.env.TABLE_NAME,
        Item: item,
      })
    );
  }
};