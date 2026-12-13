<script lang="ts">
    import type { Project } from '$lib/data/projects';

    let { project }: { project: Project } = $props();

    const colors = [
        'bg-red-500',
        'bg-orange-500',
        'bg-amber-500',
        'bg-green-500',
        'bg-teal-500',
        'bg-sky-500',
        'bg-blue-500',
        'bg-purple-500',
        'bg-pink-500',
        'bg-gray-500',
    ];
    function RandomColor() {
        const randomColor = colors[Math.floor(Math.random() * colors.length)]
        return (randomColor);
    }
</script>
<!--TODO: Style project cards-->
<div class="min-w-1 border-3 border-white rounded-lg p-10 flex flex-col justify-around">
    <img src={project.image} alt={project.id} />

    <p class="text-xl font-bold p-3">{project.title}</p>

    <p class="p-3">{project.description}</p>

    <div class="m-1 flex flex-wrap">
        {#each project.technologies as technology}
            <span class="min-w-1 p-1 border-2 rounded-md m-1 {RandomColor()}">{technology}</span>
        {/each}
    </div>
    <br>
        <span class="{project.status == 'Complete' ? 'bg-green-500' : 'bg-yellow-500'} p-1 m-1">{project.status}</span>
        <a href="{project.repoUrl}"><img src="images/GitHub_Invertocat_White.svg" class="m-2 p-1 max-w-15" alt="Github Logo link to repository"/></a>
</div>

