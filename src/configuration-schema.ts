/*!
 * Copyright 2023, Staffbase GmbH and contributors.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { UiSchema } from "@rjsf/core";
import { JSONSchema7 } from "json-schema";

/**
 * schema used for generation of the configuration dialog
 * see https://react-jsonschema-form.readthedocs.io/en/latest/ for documentation
 */
export const configurationSchema: JSONSchema7 = {
  properties: {
    achievers_url: {
      type: "string",
      title: "Achievers URL"
    },
    client_id: {
      type: "string",
      title: "Achievers Client ID"
    },
    client_secret: {
      type: "string",
      title: "Achievers Client Secret"
    },
    button_text:{
      type: "string",
      title: "Text displayed on button"
     },
     button_color:{
      type: "string",
      title: "Button Color"
     },
     button_url: {
      type: "string",
      title: "Navigate on button click"
    },
  },
  required  : ["client_id", "client_secret","achievers_url", "button_url","button_text", "button_color" ],
  dependencies: {}
};

/**
 * schema to add more customization to the form's look and feel
 * @see https://react-jsonschema-form.readthedocs.io/en/latest/api-reference/uiSchema/
 */
export const uiSchema: UiSchema = {
  achievers_url:{
    "ui:help": "This url is required to fetch data",
  },
  client_id: {
    "ui:help": "Client Id is required to create authentication token",
  },
  client_secret: {
    "ui:help": "Client Secret required to create authentication token",
  },
  button_url: {
    "ui:help": "Destination url when button is clicked",
  },
  button_text: {
    "ui:help": "Text displayed on button",
  },
  button_color: {
    "ui:help": "Hex color for bottom buttom, hashtag is not needed",
  }
};
