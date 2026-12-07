import { ROLES } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import type { CurrentUser } from "@/shared/api/types";
import { AdminActivityTimeline } from "../../components/controls/AdminActivityTimeline";
import { CustomerAddressesTab } from "../../components/controls/CustomerAddressesTab.component";
import { CustomerCartTab } from "../../components/controls/CustomerCartTab.component";
import {
  CustomerReturnsTab,
  CustomerTicketsTab,
} from "../../components/controls/CustomerCasesTab.component";
import { CustomerContentTab } from "../../components/controls/CustomerContentTab.component";
import { CustomerOrdersTab } from "../../components/controls/CustomerOrdersTab.component";
import { CustomerWalletTab } from "../../components/controls/CustomerWalletTab.component";
import type { AdminSectionTabItem } from "../../types/shared/adminSectionTabs.types";
import { AdminNotesAndTagsTab } from "../shared/AdminNotesAndTagsTab.component";
import { AdminSecurityTab } from "../shared/AdminSecurityTab.component";
import { UserProfileTab } from "./UserProfileTab.component";

const tabs = adminControlsLabels.tabs;

interface UserTabsInput {
  user: CurrentUser & {
    lastInvite?: Parameters<typeof UserProfileTab>[0]["user"]["lastInvite"];
  };
  readOnly: boolean;
  onChanged: () => void;
}

/** The tabs of a user's page. A customer has the full set; anyone else has the profile, security, notes and activity. */
export function buildUserTabs({
  user,
  readOnly,
  onChanged,
}: UserTabsInput): AdminSectionTabItem[] {
  const customer = user.role === ROLES.CUSTOMER;
  const id = user.id;
  const customerTabs: AdminSectionTabItem[] = customer
    ? [
        {
          value: "orders",
          label: tabs.orders,
          content: <CustomerOrdersTab customerId={id} />,
        },
        {
          value: "returns",
          label: tabs.returns,
          content: <CustomerReturnsTab customerId={id} />,
        },
        {
          value: "tickets",
          label: tabs.tickets,
          content: <CustomerTicketsTab customerId={id} />,
        },
        {
          value: "wallet",
          label: tabs.wallet,
          content: <CustomerWalletTab userId={id} name={user.name} />,
        },
        {
          value: "addresses",
          label: tabs.addresses,
          content: <CustomerAddressesTab userId={id} readOnly={readOnly} />,
        },
        {
          value: "cart",
          label: tabs.cart,
          content: <CustomerCartTab userId={id} readOnly={readOnly} />,
        },
        {
          value: "content",
          label: tabs.content,
          content: (
            <CustomerContentTab
              userId={id}
              name={user.name}
              readOnly={readOnly}
            />
          ),
        },
      ]
    : [];
  return [
    {
      value: "profile",
      label: tabs.profile,
      content: (
        <UserProfileTab user={user} readOnly={readOnly} onChanged={onChanged} />
      ),
    },
    ...customerTabs,
    {
      value: "security",
      label: tabs.security,
      content: (
        <AdminSecurityTab
          kind="user"
          entityId={id}
          name={user.name}
          readOnly={readOnly}
        />
      ),
    },
    {
      value: "notes",
      label: tabs.notes,
      content: <AdminNotesAndTagsTab kind="user" entityId={id} />,
    },
    {
      value: "activity",
      label: tabs.activity,
      content: <AdminActivityTimeline kind="user" entityId={id} />,
    },
  ];
}
