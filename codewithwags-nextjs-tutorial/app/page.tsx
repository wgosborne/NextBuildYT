/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import axios from "axios";
import Image from "next/image";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useEffect } from "react";
import { useStore } from "./store/store";

export default function Home() {
  const activities = useStore((state) => state.activities);
  const fetchActivitiesFromStrava = useStore(
    (state) => state.fetchActivitiesFromStrava
  );

  useEffect(() => {
    fetchActivitiesFromStrava();
  }, []);

  useEffect(() => {
    console.log("ACTIVITIES", activities);
  }, [activities]);

  return (
    <div className="p-4">
      <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        {activities.length > 0 ? (
          <div className="w-full row-start-2 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {activities.map((activity: any) => (
              <Card
                key={activity.id}
                className="h-[310px] w-full flex flex-col justify-between"
              >
                <CardHeader>
                  <CardTitle>{activity.name}</CardTitle>
                  <CardDescription>{activity.type}</CardDescription>
                </CardHeader>
                <CardContent>
                  Distance in Miles:&nbsp;
                  {(activity.distance / 1609.34).toFixed(2)}
                </CardContent>
                <CardFooter className="flex-col gap-2">
                  Kudos Count:&nbsp; {activity.kudos_count}
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <p>Loading activities...</p>
        )}
      </div>
    </div>
  );
}
