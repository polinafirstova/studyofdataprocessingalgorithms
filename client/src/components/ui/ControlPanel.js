import {
    VscAdd,
    VscArrowLeft,
    VscChecklist,
    VscChromeClose,
    VscEdit,
    VscGraphScatter,
    VscQuestion,
    VscSettingsGear,
    VscSignOut,
    VscTrash
} from "react-icons/vsc";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../contexts/StoreContext";
import TooltipIcon from './TooltipIcon';

export default function ControlPanel({
    add,
    edit,
    deleteItem,
    assessment,
    back,
    visualization,
    question,
    settings,
    closeItem,
    out,
    editAccount,
    deleteAccount
}) {
    const rootStore = useStore()
    const isAdmin = rootStore.userStore.isAdmin;
    const isTeacher = rootStore.userStore.isTeacher;

    const controls = [];
    const navigate = useNavigate()

    if (back) {
        controls.push({
            icon: <VscArrowLeft className="h-5 w-5" />,
            tooltipText: back.tooltipText,
            onClick: back.onClick,
        });
    }

    if (editAccount) {
        controls.push({
            icon: <VscEdit className="h-5 w-5" />,
            tooltipText: editAccount.tooltipText,
            link: editAccount.link,
            onClick: editAccount.onClick,
        });
    }

    if (deleteAccount) {
        controls.push({
            icon: <VscTrash className="h-5 w-5" />,
            tooltipText: deleteAccount.tooltipText,
            onClick: deleteAccount.onClick,
        });
    }

    if (isAdmin || isTeacher) {
        if (add) {
            controls.push({
                icon: <VscAdd className="h-5 w-5" />,
                tooltipText: add.tooltipText,
                onClick: add.onClick,
            });
        }

        if (edit) {
            controls.push({
                icon: <VscEdit className="h-5 w-5" />,
                tooltipText: edit.tooltipText,
                link: edit.link,
                onClick: edit.onClick,
            });
        }

        if (deleteItem) {
            controls.push({
                icon: <VscTrash className="h-5 w-5" />,
                tooltipText: deleteItem.tooltipText,
                onClick: deleteItem.onClick,
            });
        }

        if (assessment) {
            controls.push({
                icon: <VscChecklist className="h-5 w-5" />,
                tooltipText: assessment.tooltipText,
                link: assessment.link,
            });
        }

        if (visualization) {
            controls.push({
                icon: <VscGraphScatter className="h-5 w-5" />,
                tooltipText: visualization.tooltipText,
                link: visualization.link,
            });
        }

        if (question) {
            controls.push({
                icon: <VscQuestion className="h-5 w-5" />,
                tooltipText: question.tooltipText,
                link: question.link,
                onClick: question.onClick,
            });
        }

        if (settings) {
            controls.push({
                icon: <VscSettingsGear className="h-5 w-5" />,
                tooltipText: settings.tooltipText,
                onClick: settings.onClick,
            });
        }

        if (closeItem) {
            controls.push({
                icon: <VscChromeClose className="h-5 w-5" />,
                tooltipText: closeItem.tooltipText,
                onClick: closeItem.onClick,
            });
        }
    }

    if (out) {
        controls.push({
            icon: <VscSignOut className="h-5 w-5" />,
            tooltipText: out.tooltipText,
            onClick: out.onClick,
        });
    }

    return (
        <div className="flex flex-row gap-4 items-center justify-start w-fit py-2 px-4 bg-white rounded-full border border-secondary">
            {controls.map((control, index) => (
                <TooltipIcon
                    key={index}
                    icon={control.icon}
                    tooltipText={control.tooltipText}
                    color="primary"
                    onClick={control.link ? () => { navigate(control.link) } : control.onClick}
                />
            ))}
        </div>
    );
}