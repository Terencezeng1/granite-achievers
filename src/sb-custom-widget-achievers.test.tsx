import React from "react"
import { render} from "@testing-library/react"

import {SbCustomWidgetAchievers} from "./sb-custom-widget-achievers";

describe("SbCustomWidgetAchievers", () => {
    it("should render the component", () => {
        render(<SbCustomWidgetAchievers clientId="clientId" clientSecret="secret" />);

        //expect(screen.getByText(/Hello World/)).toBeInTheDocument();
    })
})
