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

import React, { ReactElement, useEffect, useState } from "react";
import { BlockAttributes } from "widget-sdk";
import moment from "moment";
import { useInView } from "react-intersection-observer";

export interface SbCustomWidgetAchieversProps extends BlockAttributes {
  client_id: string;
  client_secret: string;
  achievers_url: string;
  button_url: string;
  button_text: string;
  button_color: string;
}
interface UserType {
  id: string;
  name: string;
  profileImageUrl: string;
  href: string;
}

enum EventType {
  Recognition = "recognition",
  Celebration = "celebration",
}

interface PostType {
  id: string;
  date: string;
  eventType: EventType;
  subjectPK: string;
  title: string;
  message: string;
  creator: UserType;
  participants: UserType[];
  iconHref: string;
  imageHref: string;
  publicUrl: string;
  activityScore: string;
  comments: {
    counts: string;
  };
  boosts: {
    counts: string;
  };
  likes: {
    counts: string;
  };
}

export const Post = ({ data }: { data: PostType }) => (
  <div
    key={data.id}
    style={{
      borderBottom: "1px solid rgba(0, 0, 0, 0.5)",
      paddingBottom: 5,
      marginBottom: 5,
      paddingLeft: 3,
      paddingRight: 3,
      marginLeft: 5,
      marginRight: 5,
    }}
  >
    <div
      style={{ display: "flex", flexDirection: "row", alignItems: "center" }}
    >
      <img
        style={{
          width: 35,
          height: 35,
          borderRadius: 50,
          border: "1px solid rgba(0, 0, 0, 0.5)",
        }}
        src={data.participants[0].profileImageUrl}
      />
      <div style={{ padding: 0, marginLeft: 5 }}>
        <div style={{ fontSize: 12 }}>{data.participants[0].name}</div>
        {data.eventType === EventType.Recognition ? (
          <div style={{ fontSize: 10 }}>
            was recognized by {data.creator.name}
          </div>
        ) : null}
      </div>
    </div>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyItems: "center",
      }}
    >
      <div style={{ fontSize: 12, textAlign: "center", fontWeight: "bold" }}>
        {data.title}
      </div>
      {data.eventType === EventType.Recognition &&
        data.imageHref[data.imageHref.length - 1] != "/" && (
          <img src={data.imageHref} style={{ maxHeight: 250 }} />
        )}
    </div>
    {data.message ? <div style={{ fontSize: 12 }}>{data.message}</div> : null}
    {data.eventType === EventType.Recognition ? (
      <div
        style={{ display: "flex", flexDirection: "row", alignItems: "center" }}
      >
        <img
          style={{
            width: 25,
            height: 25,
            borderRadius: 50,
            border: "1px solid rgba(0, 0, 0, 0.5)",
          }}
          src={data.creator.profileImageUrl}
        />
        <div style={{ fontSize: 10, marginLeft: 5 }}>
          {data.creator.name} {moment(data.date).format("MMM do yyyy")}
        </div>
      </div>
    ) : null}

    <div style={{ display: "flex", flexDirection: "row", marginTop: 6 }}>
      <div style={{ fontSize: 10 }}>Likes: {data.likes.counts}</div>
      <div style={{ fontSize: 10, marginLeft: 5, marginRight: 5 }}>
        Boosts: {data.boosts.counts}
      </div>
      <div style={{ fontSize: 10 }}>Comments: {data.comments.counts}</div>
    </div>
  </div>
);

export const SbCustomWidgetAchievers = ({
  client_id,
  client_secret,
  achievers_url,
  button_url,
  button_text = "Submit a Recognition!",
  button_color = "00693C",
}: SbCustomWidgetAchieversProps): ReactElement => {
  const [loading, setLoading] = useState<boolean>(true);
  const [authToken, setAuthToken] = useState<string | undefined>(undefined);
  const [data, setData] = useState<PostType[]>([]);
  const [nextPage, setNextPage] = useState<string>(
    `${achievers_url}/api/v5/newsfeed-events`,
  );
  const { ref, inView } = useInView();

  const getAPIToken = async () => {
    try {
      const body = {
        grant_type: "client_credentials",
        scope: "read",
        client_id: client_id,
        client_secret: client_secret,
      };
      const response = await fetch(
        `${achievers_url}/oauth/v2/openIDConnectClient/token`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        },
      );
      const json = await response.json();
      setAuthToken(json.access_token);
      return json;
    } catch (err) {
      console.log(err);
    }
  };

  const GetData = async (token: string) => {
    try {
      const response = await fetch(nextPage, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken ? authToken : token}`,
        },
      });
      const res_data = await response.json();
      setNextPage(res_data.paging.next);
      setData((prev) => [...prev, ...res_data.items]);
      return;
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    (async () => {
      const token = await getAPIToken();
      await GetData(token.access_token);
    })();
    setLoading(false);
  }, []);

  useEffect(() => {
    (async () => {
      if (!loading) {
        if (inView && nextPage && authToken) {
          await GetData(authToken);
        }
      }
    })();
  }, [inView]);

  return (
    <div style={{}}>
      {loading ? (
        <div style={{ fontSize: 24, fontWeight: "bold" }}>Loading...</div>
      ) : (
        <div
          style={{
            height: 450,
            overflowY: "scroll",
            border: "1px solid rgba(0, 0, 0, 0.05)",
          }}
        >
          {data.map((data: PostType) => (
            <Post data={data} key={data.id} />
          ))}
          <div ref={ref} style={{ height: 10 }} />
        </div>
      )}
      <a href={button_url} target="_blank" rel="noopener noreferrer">
        <div
          style={{
            backgroundColor: `#${button_color ? button_color : "720070"}`,
            padding: 6,
            textAlign: "center",
            color: "white",
            textDecoration: "none",
            borderRadius: 10,
          }}
        >
          {button_text ? button_text : "Submit a Recognition!"}
        </div>
      </a>
    </div>
  );
};
