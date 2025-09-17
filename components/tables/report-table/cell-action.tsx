"use client";
import { useState } from "react";
import { ReportState, useReportStore } from "@/lib/store";
import { useToast } from "../../ui/use-toast";
import { deleteData, getData, patchData } from "@/apiConfig/interceptors";
import { Trash, Eye, AlertTriangle, CheckCircle, User, Calendar, Flag, MessageSquare } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface CellActionProps {
    data: any;
}

export const ReportCellAction: React.FC<CellActionProps> = ({ data }) => {
    const { getReports }: any = useReportStore((state: ReportState) => ({
        getReports: state.getReports,
    }));
    const [loading, setLoading] = useState(false);
    const [openViewModal, setOpenViewModal] = useState(false);
    const [openActionModal, setOpenActionModal] = useState<"edit" | "delete" | null>(null);
    const { toast } = useToast();

    async function fetchData() {
        try {
            const result = await getData(`/admin/reports`);
            if (result.data.status === 200) {
                getReports(result?.data?.data);
            } else if (result?.data?.status === 400) {
                getReports([]);
            }
        } catch (error) {
            console.log("error >>>", error);
        }
    }

    const onConfirmDelete = async () => {
        setLoading(true);
        try {
            const result = await deleteData(`/admin/reports/${data?.id}`);
            if (result?.status === 200) {
                fetchData();
                toast({
                    variant: "success",
                    title: "Report Resolved & Deleted",
                    description: "The report has been resolved and deleted from the mobile app",
                });
            } else {
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "There was a problem with your request.",
                });
            }
        } catch (error) {
            console.log("Delete error", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "There was a problem with your request.",
            });
        } finally {
            setLoading(false);
            setOpenActionModal(null)
        }
    };

    const onConfirmEdit = async () => {
        setLoading(true);
        try {
            const result = await patchData(`/admin/reports/${data?.id}`, {});
            if (result?.status === 200) {
                fetchData();
                toast({
                    variant: "success",
                    title: "Report Resolved",
                    description: "The report has been marked as resolved",
                })
            } else {
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "There was a problem resolving the report.",
                });
            };
        } catch (error) {
            console.log("Edit error", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "There was a problem resolving the report.",
            });
        } finally {
            setLoading(false);
            setOpenActionModal(null)
        }
    };

    const getStatusColor = (status: boolean) => {
        return status
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800'
            : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800';
    };

    const getStatusText = (status: boolean) => (status ? 'Resolved' : 'Pending');

    const formatDate = (dateString: string) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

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

    const getReportTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            'VISAS': 'bg-blue-50 text-blue-700 border-blue-200',
            'FLYBIKE': 'bg-green-50 text-green-700 border-green-200',
            'MARKETPLACE': 'bg-purple-50 text-purple-700 border-purple-200',
            'LOSTANDFOUND': 'bg-orange-50 text-orange-700 border-orange-200',
            'COMPANIONS': 'bg-pink-50 text-pink-700 border-pink-200',
            'MYBIKES': 'bg-cyan-50 text-cyan-700 border-cyan-200',
            'MYSETUPS': 'bg-indigo-50 text-indigo-700 border-indigo-200',
            'WAYPOINTDETAILS': 'bg-teal-50 text-teal-700 border-teal-200',
            'WAYPOINTCOMMENTS': 'bg-emerald-50 text-emerald-700 border-emerald-200',
            'LIVEUPDATES': 'bg-red-50 text-red-700 border-red-200',
            'MEETUPS': 'bg-yellow-50 text-yellow-700 border-yellow-200',
        };

        return colors[type?.toUpperCase()] || 'bg-gray-50 text-gray-700 border-gray-200';
    };

    return (
        <>
            {/* Edit Confirmation Modal */}
            <Dialog open={openActionModal !== null} onOpenChange={() => setOpenActionModal(null)}>
                <DialogContent className="rounded-2xl border-0 shadow-2xl max-w-lg bg-white dark:bg-gray-900">
                    <DialogHeader className="text-center pb-2">
                        <DialogTitle className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            {openActionModal === 'edit' ? "Resolve This Report" : "Delete & Resolve Report"}
                        </DialogTitle>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                            {openActionModal === 'edit' ? (
                                <>
                                    Are you sure you want to mark this report status as resolved? <br />
                                    This action <span className="font-semibold text-[#FF0000]">cannot be undone</span>.
                                </>
                            ) : (
                                <>
                                    This report will be <strong>permanently deleted from the mobile app</strong> and marked as resolved. <br />
                                    This action <span className="font-semibold text-[#FF0000]">cannot be undone</span>.
                                </>
                            )}
                        </p>
                    </DialogHeader>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-6">
                        <Button
                            variant="outline"
                            onClick={() => setOpenActionModal(null)}
                            className="flex-1 rounded-xl border-gray-200 dark:border-gray-700"
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={openActionModal === 'edit' ? onConfirmEdit : onConfirmDelete}
                            variant="destructive"
                            className="flex-1 rounded-xl text-white"
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                                    {openActionModal === 'edit' ? "Resolving..." : "Deleting..."}
                                </div>
                            ) : (
                                openActionModal === 'edit' ? "Resolve" : "Delete"
                            )}
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* View Details Modal */}
            <Dialog open={openViewModal} onOpenChange={setOpenViewModal}>
                <DialogContent className="rounded-2xl border-0 shadow-2xl max-w-lg bg-white dark:bg-muted cross-button">
                    <DialogHeader className="pb-6">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                                    <Flag className="w-5 h-5 text-red-600 dark:text-red-400" />
                                </div>
                                <div>
                                    <DialogTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                        Report Details
                                    </DialogTitle>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        ID: #{data.id || "N/A"}
                                    </p>
                                </div>
                            </div>
                            <div
                                className={`px-3 py-1 rounded-full text-xs font-medium border mt-4 ${getStatusColor(data.status)}`}
                            >
                                {getStatusText(data.status)}
                            </div>
                        </div>
                    </DialogHeader>

                    <div className="space-y-6">
                        {/* Report Message */}
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <MessageSquare className="w-4 h-4 text-gray-500" />
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</span>
                            </div>
                            <p className="text-sm text-gray-900 dark:text-gray-100 leading-relaxed max-h-52 overflow-auto">
                                {data.message || "No message provided"}
                            </p>
                        </div>

                        {/* Report Details Grid */}
                        <div className="grid grid-cols-1 gap-4">
                            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Reporter</span>
                                </div>
                                <span className="text-sm text-gray-900 dark:text-gray-100 font-medium">
                                    {data?.user?.name || "unknown_user"}
                                </span>
                            </div>

                            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Reported At</span>
                                </div>
                                <span className="text-sm text-gray-900 dark:text-gray-100 font-medium">
                                    {formatDate(data.createdAt)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between py-3">
                                <div className="flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Report Type</span>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getReportTypeColor(data.reportType)}`}>
                                    {formatReportType(data.reportType, data.isOpenRoute)}
                                </span>
                            </div>
                        </div>

                        {/* Action Button */}
                        {!data.isDeleted && <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-center gap-6">
                            {!data.status && <Button
                                variant="destructive"
                                className="rounded-xl bg-red-600 hover:bg-red-700 w-1/2 text-white"
                                onClick={() => {
                                    setOpenViewModal(false);
                                    setOpenActionModal("edit");
                                }}
                            >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Resolve
                            </Button>}

                            <Button
                                variant="destructive"
                                className="rounded-xl bg-red-600 hover:bg-red-700 w-1/2 text-white"
                                onClick={() => {
                                    setOpenViewModal(false);
                                    setOpenActionModal("delete");
                                }}
                            >
                                <Trash className="w-4 h-4 mr-2" />
                                Delete
                            </Button>

                        </div>}
                    </div>
                </DialogContent>
            </Dialog>

            {/* Action Icons */}
            <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg ">
                    <Eye
                        className="cursor-pointer w-[18px] h-[18px] "

                        onClick={() => setOpenViewModal(true)}
                    />
                </div>
                <div className="p-1.5 rounded-lg">
                    <CheckCircle
                        className={`h-4 w-4 ${
                        !data?.status === false ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                        }`}
                        onClick={() => {
                            if (!data?.status) setOpenActionModal("edit");
                        }}
                    />

                </div>
                <div className="p-1.5 rounded-lg">
                    <Trash
                        className={`h-4 w-4 ${
                        !data?.isDeleted === false ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                        }`}
                        onClick={() => {
                            if (!data?.isDeleted) setOpenActionModal("delete");
                        }}
                    />
                </div>
            </div>
        </>
    );
};