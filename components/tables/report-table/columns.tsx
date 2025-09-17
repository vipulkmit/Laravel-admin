"use client";
import { ColumnDef } from "@tanstack/react-table";
import { ReportCellAction } from "./cell-action";

const formatReportType = (type: string, isOpenRoute?: boolean) => {
  if (!type) return "General";

  const formattedTypes: Record<string, string> = {
    'VISAS': 'Visas',
    'FLYBIKE': 'Fly Bike',
    'MARKETPLACE': 'Market Place',
    'LOSTANDFOUND': 'Lost and Found',
    'COMPANIONS': 'Companions',
    'MYBIKES': 'My Bikes',
    'MYSETUPS': 'My Setups',
    'WAYPOINTDETAILS': 'Waypoint Details',
    'WAYPOINTCOMMENTS': 'Waypoint Comments',
    'LIVEUPDATES': 'Live Updates',
    'MEETUPS': 'Meetups'
  };

  const upperType = type.toUpperCase();
  const formattedType = formattedTypes[upperType] || type;

  if (isOpenRoute) {
    return `${formattedType} (Free ride)`;
  }

  if (upperType.startsWith('WAYPOINT')) {
    return `${formattedType} (Route)`;
  }

  return formattedType;
};

export const columns: ColumnDef<any>[] = [
  {
    accessorKey: "reportType",
    header: "Module",
    cell: ({ row }) => {
      const reportType = row.getValue("reportType") as string;
      const isOpenRoute = row.original.isOpenRoute;
      return <div className="font-medium">
        {formatReportType(reportType, isOpenRoute)}
      </div>
    }
  },
  {
    accessorKey: "reportTypeId",
    header: "Reporter",
    cell: ({ row }) => <div>
      {row?.original?.user?.name || "N/A"}</div>
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: (info) => {
      const status: boolean = info.getValue() as boolean;

      const getStatusColor = (status: boolean) => {
        return status
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800'
          : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800';
      };

      const getStatusText = (status: boolean) => (status ? 'Resolved' : 'Pending');

      const chipClasses = "px-4 py-1 rounded-full text-xs font-semibold inline-block ";

      return (
        <span
          className={`${chipClasses} ${getStatusColor(status)}`}
          aria-live="polite"
        >
          {getStatusText(status)}
        </span>
      );
    },
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => <ReportCellAction data={row.original} />,
  },
];
